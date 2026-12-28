import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });

  const setupCode = Deno.env.get("SKILLTRACK_ADMIN_SETUP_CODE");
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!setupCode || !url || !serviceKey) {
    return Response.json({ error: "Server configuration is incomplete." }, { status: 500, headers: cors });
  }

  try {
    const body = await req.json();
    const { fullName, email, password, setupCode: suppliedCode } = body;
    if (typeof fullName !== "string" || !fullName.trim() ||
        typeof email !== "string" || !email.includes("@") ||
        typeof password !== "string" || password.length < 10 ||
        typeof suppliedCode !== "string" || suppliedCode.length < 1) {
      return Response.json({ error: "Enter a name, valid email, password (at least 10 characters), and setup code." }, { status: 400, headers: cors });
    }
    if (suppliedCode !== setupCode) {
      return Response.json({ error: "The setup code is incorrect." }, { status: 403, headers: cors });
    }

    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data: existing, error: lookupError } = await admin
      .from("profiles").select("id").eq("role", "admin").limit(1);
    if (lookupError) throw lookupError;
    if (existing?.length) {
      return Response.json({ error: "The first administrator has already been registered." }, { status: 409, headers: cors });
    }

    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email: email.trim().toLowerCase(),
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName.trim() },
    });
    if (createError) throw createError;

    const { error: claimError } = await admin.rpc("claim_first_admin", {
      p_user_id: created.user.id,
      p_full_name: fullName.trim(),
    });
    if (claimError) {
      await admin.auth.admin.deleteUser(created.user.id);
      throw claimError;
    }
    return Response.json({ message: "First administrator account created. You can now sign in." }, { status: 200, headers: cors });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to register administrator." }, { status: 400, headers: cors });
  }
});

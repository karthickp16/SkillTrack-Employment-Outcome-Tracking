import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return Response.json({ error: "Server configuration is incomplete." }, { status: 500, headers: cors });

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "");
    if (!token) return Response.json({ error: "Sign in as an administrator first." }, { status: 401, headers: cors });

    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data: caller, error: callerError } = await admin.auth.getUser(token);
    if (callerError || !caller.user) return Response.json({ error: "Your session is invalid. Please sign in again." }, { status: 401, headers: cors });

    const { data: profile, error: profileError } = await admin
      .from("profiles").select("role").eq("id", caller.user.id).single();
    if (profileError || profile?.role !== "admin") return Response.json({ error: "Only administrators can create student accounts." }, { status: 403, headers: cors });

    const body = await req.json();
    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const course = typeof body.course === "string" ? body.course.trim() : "";
    const trainingCentre = typeof body.trainingCentre === "string" ? body.trainingCentre.trim() : "";
    const certificationDate = typeof body.certificationDate === "string" ? body.certificationDate : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : null;
    const consentGiven = body.consentGiven === true;

    if (!fullName || !email.includes("@") || !course || !trainingCentre || !/^\d{4}-\d{2}-\d{2}$/.test(certificationDate)) {
      return Response.json({ error: "Name, valid email, course, training centre and certification date are required." }, { status: 400, headers: cors });
    }

    const { data: invited, error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
      data: { full_name: fullName },
    });
    if (inviteError) throw inviteError;

    const traineeId = "ST-" + new Date().getFullYear() + "-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    const { error: profileInsertError } = await admin.from("profiles").insert({
      id: invited.user.id, full_name: fullName, role: "student",
    });
    if (profileInsertError) {
      await admin.auth.admin.deleteUser(invited.user.id);
      throw profileInsertError;
    }

    const { error: traineeInsertError } = await admin.from("trainees").insert({
      trainee_id: traineeId, auth_user_id: invited.user.id, full_name: fullName,
      email, phone, course, training_centre: trainingCentre,
      certification_date: certificationDate, consent_given: consentGiven,
    });
    if (traineeInsertError) {
      await admin.from("profiles").delete().eq("id", invited.user.id);
      await admin.auth.admin.deleteUser(invited.user.id);
      throw traineeInsertError;
    }

    return Response.json({ traineeId, message: "Student account created. An invitation email has been sent." }, { status: 201, headers: cors });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to create student account." }, { status: 400, headers: cors });
  }
});

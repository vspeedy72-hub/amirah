const SUPABASE_URL = " https://ubzysdrnsaisgrsxsxli.supabase.co/rest/v1/";

const SUPABASE_KEY = " sb_publishable_avhwdEmF_pFYZP5wMBz1Vg_jWMsFxl6 ";


window.supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

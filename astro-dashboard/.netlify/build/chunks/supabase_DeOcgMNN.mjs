import { createClient } from '@supabase/supabase-js';

const supabase = createClient("https://uhbihbwfofcimxpstvub.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVoYmloYndmb2ZjaW14cHN0dnViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgwNTc2MTcsImV4cCI6MjA3MzYzMzYxN30.EH2CSy7ukOYUPzH3qljfwTBMrGtPIEkEmQ_cCzYxVms", {
  auth: {
    flowType: "pkce"
  }
});

export { supabase as s };

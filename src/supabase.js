import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zokavnhwprzwxqpdjycw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpva2F2bmh3cHJ6d3hxcGRqeWN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MDcxMzgsImV4cCI6MjA3MjQ4MzEzOH0.x7l_XFdqWeqqYZNcBlpxBN1LNX1YnXSn1ECftVR48No";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

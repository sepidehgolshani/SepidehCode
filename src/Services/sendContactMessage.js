import { supabase } from "../Config/supabaseClient";

export const sendContactMessage = async (data) => {
  const { error } = await supabase.from("contact_messages").insert({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });

  if (error) {
    throw error;
  }
};

// Supabase Contact Form Setup
// 1. Created a `contact_messages` table in Supabase to store messages submitted through the public Contact Form.

// Table structure:
// - id: bigint, primary key, auto-generated
// - name: text, required
// - email: text, required
// - message: text, required
// - created_at: timestamptz, required, default now()

// 2. Enabled Row Level Security (RLS) on the `contact_messages` table.

// 3. Created an INSERT policy that allows both anonymous and authenticated users to submit contact messages:
// create policy "Anyone can send contact messages"
// on public.contact_messages
// as permissive
// for insert
// to anon, authenticated
// with check (true);

// 4- Supabase SQL Editor =>
// alter table public.contact_messages
// add column subject text not null;

// 5- Created `Services/sendContactMessage.js` in React to send form data to Supabase:

// The Contact Form can now be connected to `sendContactMessage()` so all visitors, including users who are not logged in, can submit messages and have them stored securely in Supabase.

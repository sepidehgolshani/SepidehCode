import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;

const supabasePublishableKey = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

// Supabase Setup ***********************************************************************
// 1- Register in https://supabase.com
// 2- Connect your project => Open your Supabase project and go to Connect.
// 3- Install the Supabase packages => npm install @supabase/supabase-js @supabase/ssr
// 4- Create the environment file => In the root directory of your project,
//    create a file named: .env.local
// 5- Add your Supabase environment variables => Paste the following content into .env.local:
//    If you are using React => choose React , Create react app , .env.local
//    REACT_APP_SUPABASE_URL=your_supabase_url
//    REACT_APP_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
// 6- Create supabaseClient.js file inside the Lib folder to initialize the Supabase client (this file)
//    paste the content in utils/supabase.ts

// 7- supabase.com => table => Table Editor => New Table =>
//    => Create the table with name : profile, and add columns for users' personal information.
//    and we can define a name , type, default value, being primary for each column

// 8- => Supabase => Authentication => Sign In/ Providers => Confirm email OFF

// 9- => Supabase => Table Editor => Add RLS policy =>Create Policy =>
//       Policy Name :Users can insert their own profile => INSERT =>
//       with check (auth.uid()=id); => save policy

// 10- Register in https://resend.com
// =>  api-keys => Create API key => Name: Supabase SMTP , Permission: Sending access
// => resend.com => domains => Add damin (sepidehcode.com)

// 11- Godaddy => https://dcc.godaddy.com/control/dnsmanagement?domainName=sepidehcode.com
// => add new record => add every DNS records in https://resend.com/domains/add/fd66b32d-33f7-4ff6-880d-48402c146c8d to Godaddy
// => in resend.com => click on the I`ve already added the records.
//    after some moment we will get a verified status in resend.com domain

// 12- In Supabase => Authentication =>
// => Email => SMTP settings => sender email address :noreply@sepidehcode.com ,
//    sender name : sepidehcode , host:smtp.resend.com , username: resend, password : API key in Resend.com
// 14- Again Email => Magic link or OTP=>
//     <h2>Reset your password</h2>
//     <p>We received a request to reset your password.</p>
//     <p>Your verification code is:</p>
//     <h1>{{ .Token }}</h1>
//     <p>Enter this code in the application to continue.</p>
//     <p>If you didn't request this, you can safely ignore this email.</p>
//
// 15- Add Another Policy in Supabase for having access to user profile
//     Policy command: SELECT
//     Target roles: authenticated
//     USING expression:
//     auth.uid() = id
//     Give it a name such as: Users can view their own profile
//     Click Save policy.
// 16- Add Another Policy in Supabase for Updating user profile
//     Policy command: UPDATE
//     Target roles: authenticated
//     USING expression:
//     auth.uid() = id
//     Give it a name such as: Users can update their own profile
//     Click Save policy.
// 17- For DELETING a user
//     Supabase => edge function => Deploy a new function => via editor (open editor)
//     Function name : delete-account  => Edit the function => Deploy function

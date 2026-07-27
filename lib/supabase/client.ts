import { createBrowserClient } from "@supabase/ssr";

// এই client টা ব্যবহার হয় "use client" component-এর ভেতরে,
// যেমন booking form submit করার সময়, বা image gallery load করার সময়।
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// এই client টা ব্যবহার হয় Server Component ও Server Action-এ,
// যেমন Home page-এ সরাসরি database থেকে services fetch করার সময়।
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component থেকে cookie set করার চেষ্টা হলে এই error আসতে পারে,
            // Middleware ব্যবহার করলে এটা সমস্যা করে না — ignore করা নিরাপদ।
          }
        },
      },
    }
  );
}

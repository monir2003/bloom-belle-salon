import { BRAND } from "@/constants/brand";

// এটা একটা সাময়িক (placeholder) Home page — Phase 2-এ আসল Home page বসবে।
// এটা শুধু setup ঠিক আছে কিনা যাচাই করার জন্য।
export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl font-heading text-dark mb-4">
          {BRAND.name}
        </h1>
        <p className="text-lg text-dark/70 mb-2">{BRAND.tagline}</p>
        <span className="inline-block mt-6 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
          Phase 1 Setup ✓ — {BRAND.location}
        </span>
      </div>
    </main>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="grid min-h-svh place-content-center gap-4 bg-[#050505] px-6 text-center text-[#ece4e1]">
      <h1 className="font-display text-6xl font-black uppercase">Page not found</h1>
      <p className="text-neutral-400">This file does not exist.</p>
      <Link href="/" className="mx-auto border border-neutral-600 px-6 py-3 font-semibold hover:border-white">
        Back to the gateway
      </Link>
    </main>
  );
}

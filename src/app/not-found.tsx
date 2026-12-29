import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono-label text-xs text-[var(--muted-2)]">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
        Tautan yang kamu buka mungkin sudah dipindahkan atau tidak tersedia.
      </p>
      <Link href="/" className="btn-primary mt-6">
        <ArrowLeft size={14} />
        Kembali ke beranda
      </Link>
    </main>
  );
}

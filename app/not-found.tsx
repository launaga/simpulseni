import Link from 'next/link';

export default function TidakDitemukan() {
  return (
    <div className="shell py-32">
      <p className="meta">404</p>
      <h1 className="mt-4 font-display text-display">Entri tidak ditemukan</h1>
      <p className="mt-6 max-w-prose text-body text-slate">
        Halaman yang kamu tuju tidak ada di arsip. Itu bisa berarti tautannya keliru —
        atau entri ini memang belum pernah diarsipkan.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/cari" className="tombol">Cari di arsip</Link>
        <Link href="/seniman" className="tombol-garis">Jelajahi seniman</Link>
      </div>
    </div>
  );
}

import type { Ruang } from '@/lib/types';

const TEKS: Record<Ruang['statusVerifikasiData'], { label: string; jelas: string }> = {
  terverifikasi: { label: 'Terverifikasi', jelas: 'Cocok di beberapa sumber publik.' },
  indikatif: {
    label: 'Data indikatif',
    jelas: 'Jam operasional dan harga tiket adalah data yang paling cepat basi. Periksa langsung ke ruang sebelum berkunjung.',
  },
  konflik_sumber: {
    label: 'Konflik antar sumber',
    jelas: 'Sumber publik tidak sepakat mengenai entri ini. Ditampilkan apa adanya, bukan dipilih diam-diam.',
  },
};

export function PenandaVerifikasi({
  status, catatan,
}: { status: Ruang['statusVerifikasiData']; catatan?: string }) {
  const t = TEKS[status];
  const nada = status === 'terverifikasi' ? 'border-teal bg-teal/5' : 'border-merah bg-merah/5';
  return (
    <div className={`rounded-card border-l-2 ${nada} p-4`}>
      <p className="meta text-ink">{t.label}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate">{catatan ?? t.jelas}</p>
    </div>
  );
}

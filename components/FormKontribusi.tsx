'use client';

import { useState } from 'react';

/**
 * Form pengajuan §8.8. Konsep spekulatif: tidak ada backend, pengiriman
 * disimulasikan dan tidak ada data yang meninggalkan browser.
 */
export function FormKontribusi() {
  const [terkirim, setTerkirim] = useState(false);

  if (terkirim) {
    return (
      <div className="rounded-card border-l-2 border-teal bg-teal/5 p-8">
        <h2 className="font-display text-h2">Pengajuan tercatat sebagai draft</h2>
        <p className="mt-4 max-w-prose text-body text-slate">
          Dalam sistem sesungguhnya, pengajuan masuk ke CMS berstatus draft dan
          diverifikasi tim arsip sebelum tayang — tidak pernah langsung publish.
        </p>
        <p className="mt-4 max-w-prose text-sm text-slate">
          Ini konsep spekulatif: tidak ada data yang dikirim ke mana pun.
        </p>
        <button type="button" onClick={() => setTerkirim(false)} className="tombol-garis mt-6">
          Isi lagi
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setTerkirim(true); }}
      className="max-w-2xl space-y-8"
    >
      <fieldset className="space-y-5 border-t border-line pt-6">
        <legend className="meta text-ink">Identitas</legend>
        <Field id="nama" label="Nama seniman / kolektif / lembaga" required />
        <Field id="email" label="Email" type="email" required />
        <Field id="disiplin" label="Disiplin" placeholder="Lukisan, instalasi, tari…" required />
      </fieldset>

      <fieldset className="space-y-5 border-t border-line pt-6">
        <legend className="meta text-ink">Materi</legend>
        <Field id="tautan" label="Tautan materi" type="url" placeholder="Drive, situs, portofolio" required />
        <div>
          <label htmlFor="catatan" className="meta text-ink">Catatan untuk tim arsip</label>
          <textarea
            id="catatan" name="catatan" rows={5}
            className="mt-2 w-full rounded-card border border-line bg-paper px-3 py-2 text-body"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-line pt-6">
        <legend className="meta text-ink">Pernyataan hak</legend>
        <label className="flex gap-3 text-sm leading-relaxed">
          <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#EB3B39]" />
          <span>
            Saya pemegang hak atas materi ini, atau punya izin tertulis dari pemegang hak —
            termasuk hak atas foto karya, yang terpisah dari hak atas karyanya sendiri.
          </span>
        </label>
        <label className="flex gap-3 text-sm leading-relaxed">
          <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#EB3B39]" />
          <span>
            Saya memahami pengajuan masuk sebagai draft dan diverifikasi sebelum tayang.
          </span>
        </label>
      </fieldset>

      <button type="submit" className="tombol">Kirim pengajuan</button>
    </form>
  );
}

function Field({
  id, label, type = 'text', required, placeholder,
}: { id: string; label: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="meta text-ink">
        {label} {required && <span className="text-merah-deep">*</span>}
      </label>
      <input
        id={id} name={id} type={type} required={required} placeholder={placeholder}
        className="mt-2 w-full rounded-card border border-line bg-paper px-3 py-2 text-body"
      />
    </div>
  );
}

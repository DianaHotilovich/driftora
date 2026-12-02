'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Level, summarizeTrip, TripItem } from '@driftora/shared';
import { Money, Top, useApp } from '@/components/App';
import { race } from '@/lib/data';
import { load, save } from '@/lib/store';

/**
 * Step 4: how to book. Driftora only links to official sellers and partners.
 * No payment is taken in the app and the trip is never sold as one package
 * (ustawa o imprezach turystycznych – see Driftora_analiza_prawna.pdf).
 */
export default function Book() {
  const { t, lang, rates, currency } = useApp();
  const router = useRouter();
  const [draft, setDraft] = useState<{ raceId: string; level: Level; items: TripItem[] } | null>(null);

  useEffect(() => { setDraft(load('draft')); }, []);
  if (!draft) return <main className="wrap"><Top back="/races/" /><p>{t.noTrip}</p></main>;

  const r = race(draft.raceId)!;
  const s = summarizeTrip(draft.items, 'EUR', rates);

  return (
    <main className="wrap">
      <Top back={`/races/${draft.raceId}/${draft.level}/`} label={`${t.step} 4 ${t.of} 4`} />
      <h1>{t.howPay}</h1>
      <div className="note" role="note">{t.separate}</div>
      <div className="stack">
        {s.items.map(({ offer: o, lineTotal }) => (
          <div key={o.id} className="card">
            <div className="row"><span className="muted">{t[o.type]}</span><Money amount={lineTotal} currency="EUR" /></div>
            <b>{o.title[lang]}</b>
            <a className="btn ghost" href={o.url} target="_blank" rel="noreferrer">{t.bookAt} {o.partner}</a>
          </div>
        ))}
        {s.missing.length > 0 && (
          <div className="card">
            <div className="muted">{t.missing}: {s.missing.map((m) => t[m]).join(', ')}</div>
            <a className="btn ghost" href={r.officialTicketsUrl} target="_blank" rel="noreferrer">{t.officialTickets}</a>
          </div>
        )}
      </div>
      <div className="card"><div className="row"><span className="muted">{t.toPay}</span><Money amount={s.total} currency="EUR" big /></div></div>
      <div className="bottom">
        <button className="btn" onClick={() => { save('trip', { ...draft, id: `plan-${Date.now()}`, currency, total: s.total, status: 'planned' }); router.push('/trip/'); }}>{t.saveTrip}</button>
        <Link href={`/guides/${r.countryCode}/`} className="btn link">{t.guide}</Link>
      </div>
    </main>
  );
}

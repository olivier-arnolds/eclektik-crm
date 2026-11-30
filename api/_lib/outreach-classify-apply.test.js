import { describe, it, expect } from 'vitest';
import { alleenNieuwe, bekendeBerichten, verwijzingVelden } from './outreach-classify-apply.js';

const k = (messageId, internetMessageId = null) => ({ messageId, internetMessageId });

describe('alleenNieuwe', () => {
  it('KRITIEK: al verwerkte antwoorden tellen niet mee', () => {
    // Zonder dit telde de inboxcron elke ronde alle antwoorden sinds de start.
    // Boven de 25 schoof de scantijd nooit meer op en stopten de opvolgmails.
    const kandidaten = Array.from({ length: 39 }, (_, i) => k(`g${i}`, `<m${i}@x>`));
    const seen = new Set(kandidaten.slice(0, 38).map(c => c.internetMessageId));
    const r = alleenNieuwe(kandidaten, seen);
    expect(r).toHaveLength(1);
    expect(r[0].messageId).toBe('g38');
  });

  it('herkent een verplaatst bericht aan het internet-id', () => {
    // Graph geeft een gearchiveerd bericht een nieuw id; het internet-id blijft.
    expect(alleenNieuwe([k('nieuw-graph-id', '<vast@x>')], new Set(['<vast@x>']))).toEqual([]);
  });

  it('herkent ook op het Graph-id', () => {
    expect(alleenNieuwe([k('g1')], new Set(['g1']))).toEqual([]);
  });

  it('telt dezelfde mail in twee mappen maar een keer', () => {
    const r = alleenNieuwe([k('inbox-id', '<een@x>'), k('archief-id', '<een@x>')], new Set());
    expect(r).toHaveLength(1);
  });

  it('slaat een kandidaat zonder id over en verandert de meegegeven set niet', () => {
    const seen = new Set(['a']);
    expect(alleenNieuwe([{}, k('b')], seen).map(c => c.messageId)).toEqual(['b']);
    expect([...seen]).toEqual(['a']);
  });
});

describe('bekendeBerichten', () => {
  // Nep-Supabase die bijhoudt hoe groot elke .in()-lijst was.
  const nep = (rijen) => {
    const lijsten = [];
    const client = {
      from: () => ({
        select: () => ({
          eq: () => ({
            in: async (kolom, waarden) => {
              lijsten.push(waarden.length);
              return { data: rijen.filter(r => waarden.includes(r[kolom])), error: null };
            },
          }),
        }),
      }),
    };
    return { client, lijsten };
  };

  it('zoekt in stukken, want Graph-ids maken de URL anders te lang', async () => {
    const kandidaten = Array.from({ length: 95 }, (_, i) => k(`g${i}`, `<m${i}@x>`));
    const { client, lijsten } = nep([{ provider_message_id: 'g3', internet_message_id: '<m3@x>' }]);
    const r = await bekendeBerichten(client, kandidaten);
    expect(Math.max(...lijsten)).toBeLessThanOrEqual(40);
    expect(lijsten.reduce((a, b) => a + b, 0)).toBe(190); // beide sleutels, alles bekeken
    expect(r.seen.has('g3')).toBe(true);
    expect(r.seen.has('<m3@x>')).toBe(true);
  });

  it('geeft een fout door in plaats van alles als nieuw te behandelen', async () => {
    const client = { from: () => ({ select: () => ({ eq: () => ({ in: async () => ({ data: null, error: { message: 'kapot' } }) }) }) }) };
    expect((await bekendeBerichten(client, [k('g1')])).fout).toMatch(/kapot/);
  });
});

describe('verwijzingVelden', () => {
  it('KRITIEK: zonder doorverwijzing geen open status', () => {
    // De kolom had 'open' als standaard, en zo stond elke verstuurde mail in
    // de werklijst met doorverwijzingen.
    for (const cls of [null, {}, { classification: 'interested' }, { referral_name: '', referral_email: null }]) {
      const v = verwijzingVelden(cls);
      expect(v).not.toHaveProperty('referral_status');
      expect(v.referral_name).toBeNull();
    }
  });

  it('een genoemde collega is een open doorverwijzing, ook met alleen een naam of alleen een adres', () => {
    expect(verwijzingVelden({ referral_name: 'Ana' }).referral_status).toBe('open');
    expect(verwijzingVelden({ referral_email: 'ana@x.com' }).referral_status).toBe('open');
    expect(verwijzingVelden({ classification: 'ooo', referral_name: 'Ana', referral_email: 'ana@x.com' }))
      .toEqual({ referral_name: 'Ana', referral_email: 'ana@x.com', referral_status: 'open' });
  });
});

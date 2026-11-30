import { describe, it, expect } from 'vitest';
import {
  amsDatum, werkdagenErtussen, werkdagenTot, beoordeelCampagne, beoordeelContent,
  moetMelden, mailInhoud,
} from './bewaking-lib.js';

// Dinsdag 1 december 2026, 07:30 in Amsterdam: het moment waarop de cron draait.
const NU = new Date('2026-12-01T06:30:00Z');

const basis = {
  naam: 'Test', kanaal: 'email', autoSend: true, dailyCap: 12, hardStopAt: null,
  aangemaakt: '2026-11-01T09:00:00Z',
  scanISO: '2026-12-01T06:00:00Z', laatsteUitISO: '2026-11-30T15:00:00Z',
  klaarStap1: 0, klaarVervolg: 0, openVoorStop: 0, wachtOpBeoordeling: 0, openVerwijzingen: 0,
};
const ernsten = (c) => beoordeelCampagne({ ...basis, ...c }, NU).map(b => b.ernst);

describe('datums', () => {
  it('rekent in Amsterdamse tijd', () => {
    expect(amsDatum('2026-11-30T23:30:00Z')).toBe('2026-12-01');
  });

  it('telt hele werkdagen ertussen, weekend niet', () => {
    expect(werkdagenErtussen('2026-11-27T15:00:00Z', NU)).toBe(1); // vr -> di: alleen maandag
    expect(werkdagenErtussen('2026-11-30T15:00:00Z', NU)).toBe(0); // gisteren
    expect(werkdagenErtussen(null, NU)).toBeNull();
  });

  it('telt werkdagen tot de stop, vandaag mee, de stopdag zelf niet als die om middernacht valt', () => {
    // Stop 19 dec 23:00 UTC = 20 dec 00:00 Amsterdam. 19 december is een
    // zaterdag, dus 1 t/m 18 december: 14 werkdagen.
    expect(werkdagenTot('2026-12-19T23:00:00Z', NU)).toBe(14);
    expect(werkdagenTot('2026-11-01T00:00:00Z', NU)).toBe(0);
  });
});

describe('beoordeelCampagne', () => {
  it('niets aan de hand bij een verse scan en verzending van gisteren', () => {
    expect(ernsten({ klaarStap1: 5, klaarVervolg: 5 })).toEqual([]);
  });

  it('KRITIEK: een oude scan met opvolgmails die klaarstaan is rood', () => {
    // Precies wat er bij AE EMEA gebeurde: 95 mensen, sinds 27 november niets.
    const r = beoordeelCampagne({ ...basis, scanISO: '2026-11-27T16:01:00Z', klaarVervolg: 95 }, NU);
    expect(r).toHaveLength(1);
    expect(r[0].ernst).toBe('rood');
    expect(r[0].wat).toMatch(/95 opvolgmails staan klaar/);
  });

  it('een oude scan zonder opvolgingen is oranje: antwoorden blijven liggen', () => {
    expect(ernsten({ scanISO: '2026-11-27T16:01:00Z' })).toEqual(['oranje']);
  });

  it('nooit gescand telt als oud', () => {
    const r = beoordeelCampagne({ ...basis, scanISO: null, klaarVervolg: 3 }, NU);
    expect(r[0].wat).toMatch(/nog nooit gescand/);
  });

  it('een LinkedIn-campagne krijgt geen e-mailscanregel', () => {
    expect(ernsten({ kanaal: 'linkedin', scanISO: null })).toEqual([]);
  });

  it('KRITIEK: een hele werkdag niets verstuurd terwijl er iemand aan de beurt is, is rood', () => {
    const r = beoordeelCampagne({ ...basis, laatsteUitISO: '2026-11-27T15:00:00Z', klaarStap1: 7 }, NU);
    expect(r.map(b => b.ernst)).toEqual(['rood']);
    expect(r[0].wat).toMatch(/7 contacten aan de beurt zijn/);
  });

  it('meldt de stilstand niet dubbel als de oude scan de oorzaak is', () => {
    // Alleen opvolgingen klaar en de scan is oud: dat is regel 1, niet ook regel 2.
    const r = beoordeelCampagne({
      ...basis, scanISO: '2026-11-27T16:01:00Z', laatsteUitISO: '2026-11-26T15:00:00Z', klaarVervolg: 10,
    }, NU);
    expect(r.map(b => b.ernst)).toEqual(['rood']);
    expect(r[0].wat).toMatch(/inbox/);
  });

  it('niets te versturen is geen stilstand, ook niet na een week', () => {
    expect(ernsten({ laatsteUitISO: '2026-11-20T15:00:00Z' })).toEqual([]);
  });

  it('zonder automatisch versturen is niets versturen de bedoeling', () => {
    expect(ernsten({ autoSend: false, laatsteUitISO: '2026-11-20T15:00:00Z', klaarStap1: 9 })).toEqual([]);
  });

  it('een campagne die nog nooit verstuurde telt vanaf het aanmaken', () => {
    const r = beoordeelCampagne({ ...basis, laatsteUitISO: null, klaarStap1: 4 }, NU);
    expect(r[0].wat).toMatch(/nog nooit iets verstuurd/);
  });

  it('na de stopdatum tellen opvolgingen niet meer als gemist', () => {
    expect(ernsten({
      hardStopAt: '2026-11-28T00:00:00Z', laatsteUitISO: '2026-11-20T15:00:00Z', klaarVervolg: 40,
    })).toEqual([]);
  });

  it('waarschuwt als de stopdatum niet te halen is met de dagcap', () => {
    // Glint Prio A op 1 december: 14 werkdagen x 15 = 210, er staan er 235 open.
    const r = beoordeelCampagne({
      ...basis, dailyCap: 15, hardStopAt: '2026-12-19T23:00:00Z', openVoorStop: 235,
    }, NU);
    expect(r.map(b => b.ernst)).toEqual(['oranje']);
    expect(r[0].wat).toMatch(/ruimte voor ongeveer 210 berichten/);
    expect(r[0].wat).toMatch(/zo'n 25 mensen/);
  });

  it('geen waarschuwing als het past', () => {
    expect(ernsten({ dailyCap: 15, hardStopAt: '2026-12-19T23:00:00Z', openVoorStop: 210 })).toEqual([]);
  });

  it('wachten op een mens is info, geen storing', () => {
    expect(ernsten({ wachtOpBeoordeling: 2, openVerwijzingen: 3 })).toEqual(['info', 'info']);
  });
});

describe('beoordeelContent', () => {
  const item = (o) => ({ status: 'scheduled', subject: 'Post', channel: 'GLINT', type: 'linkedin_post', ...o });

  it('een ingepland item dat al een uur te laat is, is rood', () => {
    const r = beoordeelContent([item({ scheduled_at: '2026-12-01T05:00:00Z' })], NU);
    expect(r).toHaveLength(1);
    expect(r[0].ernst).toBe('rood');
  });

  it('geeft de cron een half uur speling', () => {
    expect(beoordeelContent([item({ scheduled_at: '2026-12-01T06:10:00Z' })], NU)).toEqual([]);
  });

  it('negeert concepten, gepubliceerde items en de toekomst', () => {
    expect(beoordeelContent([
      item({ status: 'draft', scheduled_at: '2026-11-01T00:00:00Z' }),
      item({ status: 'published', scheduled_at: '2026-11-01T00:00:00Z' }),
      item({ scheduled_at: '2026-12-05T00:00:00Z' }),
    ], NU)).toEqual([]);
  });
});

describe('de melding', () => {
  it('KRITIEK: geen mail als er alleen iets op een mens wacht', () => {
    const info = [{ ernst: 'info', onderwerp: 'X', wat: 'a', actie: 'b' }];
    expect(moetMelden(info)).toBe(false);
    expect(mailInhoud(info, NU)).toBeNull();
    expect(mailInhoud([], NU)).toBeNull();
  });

  it('noemt het aantal stilstaande dingen in het onderwerp', () => {
    const m = mailInhoud([
      { ernst: 'rood', onderwerp: 'A', wat: 'w', actie: 'x' },
      { ernst: 'rood', onderwerp: 'B', wat: 'w', actie: 'x' },
      { ernst: 'info', onderwerp: 'C', wat: 'w', actie: 'x' },
    ], NU);
    expect(m.subject).toBe('CRM-bewaking: 2 dingen staan stil');
    expect(m.html).toContain('Wacht op jou');
  });

  it('escapet wat uit de database komt', () => {
    const m = mailInhoud([{ ernst: 'oranje', onderwerp: '<b>x</b>', wat: 'w', actie: 'x' }], NU);
    expect(m.html).toContain('&lt;b&gt;x&lt;/b&gt;');
    expect(m.subject).toBe('CRM-bewaking: 1 aandachtspunt');
  });

  it('bevat geen em-dashes', () => {
    const r = beoordeelCampagne({
      ...basis, scanISO: null, klaarVervolg: 3, dailyCap: 1, hardStopAt: '2026-12-19T23:00:00Z',
      openVoorStop: 99, wachtOpBeoordeling: 1, openVerwijzingen: 1,
    }, NU);
    const m = mailInhoud(r, NU);
    expect(m.html + m.text + m.subject).not.toContain('\u2014');
  });
});

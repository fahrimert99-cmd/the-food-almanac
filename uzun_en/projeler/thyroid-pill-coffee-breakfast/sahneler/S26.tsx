// Sahne 26 — Singh 2000: 20 kişi, 1.200 mg kalsiyum, 3 ay, karşılaştırma grubu yok.
import React from "react";
import { Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, Ortu, RENK, ANTON, SP, ilerle, eout, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; sayi: string; alt: string; bitis?: number }> = ({ t, bas, x, sayi, alt, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.55);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 825, width: 400, transform: `translateX(-50%) scale(${sc})`, opacity: a,
      background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 24, textAlign: "center", padding: "4px 0 10px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1.1, color: RENK.lacivert }}>{sayi}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.koyuYesil }}>{alt}</div>
    </div>
  );
};

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c = s.cumleler;
  const ayrac = c[1].bas - 0.2;
  const [sc, al] = pop(t, K(1, "no separate comparison group"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [60, 60, 1800], [150, 100, 1660])}>
        <Etiket t={t} bas={K(0, "calcium carbonate")} capa={[640, 600]} konum={[380, 330]} metin="CALCIUM CARBONATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "their pill")} capa={[1045, 775]} konum={[1010, 400]} metin="THYROID PILL" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Kart t={t} bas={K(0, "20 people")} x={300} sayi="20" alt="people, steady thyroid dose" bitis={ayrac} />
      <Kart t={t} bas={K(0, "1,200 milligrams")} x={960} sayi="1,200 mg" alt="calcium a day" bitis={ayrac} />
      <Kart t={t} bas={K(0, "three months")} x={1620} sayi="3 MONTHS" alt="taken with the pill" bitis={ayrac} />
      <Kart t={t} bas={K(1, "27 to 78")} x={560} sayi="27–78" alt="years old" />
      <div style={{ position: "absolute", left: 1270, top: 838, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${RENK.mercan}`,
        borderRadius: 24, padding: "26px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.murekkep }}>
        <IkonYol ad="carpi" boyut={40} renk={RENK.mercan} />
        NO COMPARISON GROUP
      </div>
    </>
  );
};

export default S26;

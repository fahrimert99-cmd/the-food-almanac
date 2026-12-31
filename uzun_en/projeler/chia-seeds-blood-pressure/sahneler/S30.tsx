// Sahne 30 — altı aylık deneme: yulaf kepeği karışımına karşı fark yok.
import React from "react";
import { ANTON, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Boş takvim yaprağına yazı (görsel koordinatı)
const Sayfa: React.FC<{ t: number; bas: number; bitis?: number; ust: string; alt: string; renk?: string }> = ({ t, bas, bitis = 1e9, ust, alt, renk = RENK.lacivert }) => (
  <div style={{ position: "absolute", left: 1090, top: 270, width: 560, textAlign: "center", opacity: eout(ilerle(t, bas, 0.5)) * sol(t, bitis) }}>
    <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.12, color: renk, whiteSpace: "nowrap" }}>{ust}</div>
    <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>{alt}</div>
  </div>
);
const Cip: React.FC<{ t: number; bas: number; metin: string; y: number }> = ({ t, bas, metin, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 76, top: y, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
      background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
      fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const g1 = c[1].bas - 0.2, g2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 46, 1750])}>
        <Sayfa t={t} bas={K(0, "six-month")} bitis={g1} ust="6 MONTHS" alt="trial" />
        <Sayfa t={t} bas={K(1, "did not")} bitis={g2} ust="NO GAIN" alt="in blood sugar control" renk={RENK.mercan} />
        <Sayfa t={t} bas={K(2, "stayed")} ust="STEADY" alt="blood sugar control" renk={RENK.koyuYesil} />
        <div style={{ position: "absolute", left: 1090, top: 450, width: 560, textAlign: "center", fontFamily: INTER, color: RENK.lacivert, fontSize: 30, lineHeight: 1.35 }}>
          <div style={{ fontWeight: 600, opacity: eout(ilerle(t, K(2, "may partly"), 0.5)) }}>May partly reflect:</div>
          <div style={{ fontWeight: 800, opacity: eout(ilerle(t, K(2, "already"), 0.5)) }}>already fairly good at the start</div>
        </div>
        <Etiket t={t} bas={K(1, "oat bran")} capa={[430, 560]} konum={[330, 360]} metin="OAT BRAN MIXTURE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "chia did")} capa={[1090, 800]} konum={[880, 360]} metin="CHIA" renk={RENK.yesil} />
      </Kamera>
      <Cip t={t} bas={K(0, "77")} metin="77 ADULTS" y={136} />
      <Cip t={t} bas={K(0, "type 2")} metin="TYPE 2 DIABETES + EXCESS WEIGHT" y={220} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S30;

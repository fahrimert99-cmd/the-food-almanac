// Sahne 23 — terazi: çizik tava bilinen bir acil durum değil; asıl belgelenmiş zarar ısı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, INTER, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCizik = K(0, "scratched"), tDegil = K(0, "not a known");
  const tGuven = K(1, "reassurance"), tAyni = K(1, "not the same"), tKanit = K(1, "long-term");
  const tIki = K(2, "Both"), tParca = K(3, "The part"), tZarar = K(3, "documented"), tIsi = K(3, "heat");
  const kart = (bas: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1470, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, tParca - 0.3) }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  const [sx, ax] = pop(t, tAyni, 0.5);
  const [si, ai] = pop(t, tIki, 0.5);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={tCizik} capa={[300, 670]} konum={[300, 880]} metin="SCRATCHED PAN" renk={RENK.lacivert} />
        <Etiket t={t} bas={tZarar} capa={[940, 560]} konum={[1210, 780]} metin="DOCUMENTED HARM" renk={RENK.mercan} />
      </Kamera>
      {kart(tDegil, 300, "NOT A KNOWN EMERGENCY", RENK.yesil)}
      {kart(tGuven, 460, "REGULATOR REASSURANCE", RENK.altin)}
      <div style={{ position: "absolute", left: 1470, top: 538, transform: `translate(-50%, 0) scale(${sx})`, opacity: ax * sol(t, tParca - 0.3),
        }}>
        {/* "eşit değil" işareti (Anton'da ≠ yok) */}
        <svg width={90} height={90} viewBox="0 0 90 90" stroke={RENK.mercan} strokeWidth={11} strokeLinecap="round">
          <line x1={16} y1={33} x2={74} y2={33} /><line x1={16} y1={57} x2={74} y2={57} /><line x1={62} y1={10} x2={28} y2={80} />
        </svg>
      </div>
      {kart(tKanit, 660, "LONG-TERM PROOF", RENK.lacivert)}
      <div style={{ position: "absolute", left: 1470, top: 790, transform: `translate(-50%, 0) scale(${si})`, opacity: ai * sol(t, tParca - 0.3),
        fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>BOTH CAN BE TRUE</div>
      <BaslikBlok t={t} bas={tParca} satirlar={s.meta.baslik?.satirlar ?? ["THE BIGGER", "RISK: HEAT"]} x={1470} y={380} boyut={124} hiza="orta"
        adim={Math.max(0.2, tIsi - tParca - 0.6)} renkler={[RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S23;

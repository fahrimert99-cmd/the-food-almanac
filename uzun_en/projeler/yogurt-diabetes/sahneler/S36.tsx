// Sahne 36 — ayrı sorular yalnızca sonraki yıllarda soruldu; şekerin zararsız olduğu kanıtlanmış değil.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tLate = K(0, "later years"), tWeak = K(0, "weak"), tNo = c[1].bas;
  const pz = eout(ilerle(t, K(0, "separate questions"), 0.7));
  const pl = eout(ilerle(t, tLate, 0.8));
  const [sw, aw] = pop(t, tWeak, 0.55);
  const [sn, an] = pop(t, K(1, "no proof"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [30, 18, 1860], [80, 45, 1760])}>
        <Etiket t={t} bas={K(1, "added sugar")} capa={[880, 500]} konum={[640, 380]} metin="ADDED SUGAR" renk={RENK.mercan} />
      </Kamera>
      {/* temsili zaman çizgisi: ayrı sorular sonradan eklendi */}
      <div style={{ position: "absolute", left: 80, top: 60, width: 720, height: 190, opacity: pz, background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 24, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <svg width={720} height={190}>
          <line x1={40} x2={680} y1={96} y2={96} stroke={RENK.gri} strokeWidth={8} strokeLinecap="round" />
          <line x1={430} x2={430 + 250 * pl} y1={96} y2={96} stroke={RENK.altin} strokeWidth={14} strokeLinecap="round" />
          {[70, 160, 250, 340, 430, 510, 590, 670].map((x, i) => (
            <circle key={x} cx={x} cy={96} r={10} fill={i >= 4 && pl > (i - 4) / 4 ? RENK.altin : RENK.gri} />
          ))}
          <text x={40} y={150} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: RENK.gri }}>EARLY YEARS</text>
          <text x={680} y={150} textAnchor="end" opacity={pl} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: RENK.altin }}>PLAIN vs FLAVORED ASKED</text>
          <text x={680} y={46} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 18, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 80, top: 275, transform: `scale(${sw})`, transformOrigin: "0% 50%", opacity: aw,
        display: "flex", alignItems: "center", gap: 12, background: RENK.mercan, borderRadius: 999, padding: "10px 30px 10px 18px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: "#fff" }}>
        <IkonYol ad="uyari" boyut={38} renk="#fff" kalinlik={5} />
        WEAK COMPARISON
      </div>
      <div style={{ position: "absolute", left: 1000, top: 800, transform: `scale(${sn})`, opacity: an, width: 800,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "8px 20px 14px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.mercan }}>NOT PROOF THAT</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>added sugar is harmless</div>
      </div>
    </>
  );
};

export default S36;

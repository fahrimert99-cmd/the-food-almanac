// Sahne 7 — görünmez, kokusuz, tatsız: büyüteç altındaki taze yaprak.
import React from "react";
import { Etiket, INTER, IkonYol, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const DUYULAR = [
  { ifade: "see", metin: "CAN'T SEE" },
  { ifade: "smell", metin: "CAN'T SMELL" },
  { ifade: "taste", metin: "CAN'T TASTE" },
];

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTasi = K(1, "still carry");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [110, 50, 1720])}>
        {/* mercekteki temsili noktalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 22 }, (_, i) => {
            const a = random(`m${i}a`) * Math.PI * 2, r = Math.sqrt(random(`m${i}r`)) * 190;
            const [sc, al] = pop(t, tTasi + i * 0.035, 0.4);
            return <circle key={i} cx={995 + Math.cos(a) * r} cy={500 + Math.sin(a) * r * 0.75} r={11 * sc} opacity={al}
              fill={RENK.mercan} stroke="#fff" strokeWidth={3} />;
          })}
        </svg>
        <Etiket t={t} bas={K(1, "perfectly fresh")} capa={[590, 600]} konum={[430, 860]} metin="LOOKS FRESH" renk={RENK.yesil} />
        <Etiket t={t} bas={tTasi} capa={[1090, 500]} konum={[1500, 380]} metin="CAN CARRY GERMS" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 0, right: 0, top: 104, display: "flex", justifyContent: "center", gap: 28,
        opacity: sol(t, K(1, "A leaf") + 2.6) }}>
        {DUYULAR.map((d) => {
          const [sc, al] = pop(t, K(0, d.ifade), 0.45);
          return (
            <div key={d.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 32px 10px 14px",
              fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.lacivert, whiteSpace: "nowrap",
              boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>
              <span style={{ width: 48, height: 48, borderRadius: "50%", background: RENK.mercan, display: "flex",
                alignItems: "center", justifyContent: "center" }}><IkonYol ad="carpi" boyut={28} renk="#fff" /></span>
              {d.metin}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1500, top: 470, opacity: eout(ilerle(t, tTasi + 0.4, 0.4)), background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "6px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 20,
        letterSpacing: 3 }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S07;

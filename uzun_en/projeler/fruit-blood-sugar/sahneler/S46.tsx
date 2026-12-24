// Sahne 46 — sınırlılıklar: öz bildirim, küçük örneklem, kişisel yanıt.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik0 = c[1].bas - 0.3, cik1 = c[2].bas - 0.3;
  const satirlar = [
    { ad: "APPLE JUICE STUDY", bas: K(1, "apple juice"), y: 56 },
    { ad: "BANANA STUDY", bas: K(1, "banana"), y: 140 },
  ];
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "reporting")} bitis={cik0} capa={[960, 360]} konum={[960, 170]} metin="SELF-REPORTED FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "health professionals")} bitis={cik0} capa={[1420, 480]} konum={[1610, 200]} metin="HEALTH PROFESSIONALS" renk={RENK.lacivert} />
      </Kamera>
      {satirlar.map((r) => {
        const [sc, al] = pop(t, r.bas, 0.5);
        return (
          <div key={r.ad} style={{ position: "absolute", left: 960, top: r.y, transform: `translate(-50%,0) scale(${sc})`,
            opacity: al * sol(t, cik1), display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap", background: RENK.kagitAcik,
            border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px" }}>
            <span style={{ width: 360, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{r.ad}</span>
            {Array.from({ length: 10 }, (_, i) => {
              const [, a] = pop(t, K(1, "ten people") + i * 0.05, 0.3);
              return (
                <svg key={i} width={28} height={40} viewBox="0 0 28 40" style={{ opacity: 0.18 + 0.82 * a }}>
                  <circle cx={14} cy={9} r={8} fill={RENK.koyuYesil} />
                  <path d="M1 40 C1 14 27 14 27 40 Z" fill={RENK.koyuYesil} />
                </svg>
              );
            })}
          </div>
        );
      })}
      <Baslik t={t} bas={K(2, "your own body")} metin="YOUR OWN RESPONSE?" x={960} y={130} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S46;

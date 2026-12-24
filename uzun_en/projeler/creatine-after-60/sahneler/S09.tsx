// Sahne 9 — yaşla kas ve güç azalır (temsili eğri) → günlük işler → dikkatle bakmaya değer.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Liste, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const KART: React.CSSProperties = {
  position: "absolute", background: "rgba(251,248,241,0.96)", border: `3px solid ${RENK.lacivert}`, borderRadius: 28,
  boxShadow: "0 16px 36px rgba(48,40,34,0.28)",
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const a1 = eout(ilerle(t, K(0, "with age"), 0.5)) * sol(t, c[1].bas - 0.2);
  const p = einout(ilerle(t, K(0, "muscle"), 2.6));
  const a2 = eout(ilerle(t, K(1, "strength"), 0.5)) * sol(t, c[2].bas - 0.2);
  const a3 = eout(ilerle(t, K(2, "anything"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [110, 50, 1720])} />
      {a1 > 0 && (
        <div style={{ ...KART, left: 1040, top: 130, width: 800, height: 500, opacity: a1 }}>
          <svg width={800} height={500}>
            <text x={50} y={72} style={{ fontFamily: ANTON, fontSize: 48, fill: RENK.lacivert }}>MUSCLE &amp; STRENGTH</text>
            <polyline points="70,120 70,410 750,410" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
            <path d="M 80 165 C 270 170, 480 250, 730 355" fill="none" stroke={RENK.mercan} strokeWidth={13} strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
            <text x={750} y={460} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>AGE →</text>
            <text x={70} y={460} style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
          </svg>
        </div>
      )}
      {a2 > 0 && (
        <div style={{ ...KART, left: 1100, top: 130, width: 740, height: 370, opacity: a2 }} />
      )}
      <Baslik t={t} bas={K(1, "everyday")} bitis={c[2].bas - 0.2} metin="EVERYDAY LIFE" x={1150} y={215} boyut={80} renk={RENK.koyuYesil} />
      <Liste t={t} x={1150} y={300} aralik={94} boyut={36} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "carrying laundry"), metin: "Carrying laundry", bitis: c[2].bas - 0.2 },
        { bas: K(1, "getting out"), metin: "Getting out of the car", bitis: c[2].bas - 0.2 },
      ]} />
      {a3 > 0 && <div style={{ ...KART, left: 1100, top: 130, width: 740, height: 300, opacity: a3 }} />}
      <Baslik t={t} bas={K(2, "hold on")} metin="HOLD ON TO IT" x={1470} y={225} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "worth")} metin="WORTH A CAREFUL LOOK" x={1470} y={355} boyut={52} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S09;

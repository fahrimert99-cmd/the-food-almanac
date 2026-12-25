// Sahne 38 — fikir 2: ACE enzimi (yalnızca test tüpünde).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, INTER, eout, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const aD = eout(ilerle(t, K(0, "helps tighten"), 0.5));
  const gel = einout(ilerle(t, K(1, "two hibiscus"), Math.max(0.6, K(1, "blocked") - K(1, "two hibiscus"))));
  const [sc, al] = pop(t, K(1, "partly"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "test tubes")} capa={[770, 420]} konum={[760, 180]} metin="TEST TUBE WORK" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "second idea")} metin="IDEA 2" x={1500} y={150} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "enzyme")} metin={b.satirlar[0]} x={1500} y={260} boyut={132} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "ACE inhibitors")} metin="same target as ACE inhibitors" x={1500} y={350} hiza="orta" genislik={700} boyut={36} agirlik={800} />
      {/* şema: iki pigment enzime yaklaşır, yalnızca kısmen kapatır */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aD, transform: "translateX(40px)" }}>
        <path d="M1500 620 L1589 551 A112 112 0 1 0 1589 689 Z" fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={6} strokeLinejoin="round" />
        <text x={1465} y={632} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, fill: RENK.lacivert }}>ACE</text>
        {[0, 1].map((i) => (
          <circle key={i} cx={1760 - (1760 - 1567) * gel} cy={(i ? 690 : 550) + ((i ? 640 : 600) - (i ? 690 : 550)) * gel} r={23}
            fill={RENK.mercan} stroke="#fff" strokeWidth={4} opacity={eout(ilerle(t, K(1, "two hibiscus"), 0.4))} />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 1540, top: 762, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "8px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>PARTLY BLOCKED</div>
      <div style={{ position: "absolute", left: 1540, top: 840, transform: "translateX(-50%)", opacity: aD, fontFamily: INTER, fontWeight: 800,
        fontSize: 20, letterSpacing: 4, color: RENK.gri }}>ILLUSTRATIVE</div>
      <Not t={t} bas={K(1, "partly")} metin={b.not!} x={1570} y={882} hiza="orta" genislik={580} boyut={26} />
    </>
  );
};

export default S38;

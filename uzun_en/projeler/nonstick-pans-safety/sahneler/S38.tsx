// Sahne 38: kullandıkça salım azalır (temsili), nikel alerjisi olanlar doktora sorsun.
import React from "react";
import { ANTON, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Temsili yükseklikler (sayı yok): azalır, 6. turda düzleşir
const H = [190, 132, 96, 72, 58, 52, 52];

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tA = K(1, "If you have");
  const dus = K(0, "amounts fell"), duz = K(0, "leveling off"), alti = K(0, "sixth");
  const aG = eout(ilerle(t, 0.5, 0.5)) * sol(t, tA - 0.2);
  const [sc, al] = pop(t, tA + 0.1, 0.5);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [35, 30, 1850])}>
        <Etiket t={t} bas={K(0, "New pans")} bitis={tA - 0.2} capa={[350, 640]} konum={[350, 870]} metin="NEW PAN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "repeated use")} bitis={tA - 0.2} capa={[1250, 640]} konum={[1250, 870]} metin="REPEATED USE" renk={RENK.altin} />
      </Kamera>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
        <line x1={560} x2={1360} y1={370} y2={370} stroke={RENK.murekkep} strokeWidth={4} />
        {H.map((h, i) => {
          const bas = i === 0 ? K(0, "released the most") : i < 5 ? dus + (i - 1) * 0.35 : i === 5 ? duz + 0.2 : alti;
          const p = eout(ilerle(t, bas, 0.5));
          return <rect key={i} x={585 + i * 112} y={370 - h * p} width={74} height={h * p} rx={8} fill={i >= 5 ? RENK.koyuYesil : RENK.yesil} />;
        })}
        <g style={{ fontFamily: INTER, fontWeight: 800 }} fill={RENK.lacivert}>
          <text x={560} y={140} fontSize={30}>METAL RELEASE</text>
          <text x={1360} y={140} fontSize={22} textAnchor="end" fill={RENK.gri}>ILLUSTRATIVE</text>
          {H.slice(0, 6).map((_, i) => (
            <text key={i} x={622 + i * 112} y={408} fontSize={26} textAnchor="middle" opacity={eout(ilerle(t, i === 5 ? alti : dus + i * 0.3, 0.4))}>{i + 1}</text>
          ))}
        </g>
      </svg>
      <Not t={t} bas={alti} bitis={tA - 0.2} metin="Levels off by about round 6" x={1620} y={270} hiza="orta" genislik={340} boyut={34} agirlik={800} />
      <Ikon t={t} bas={tA} ad="soru" x={960} y={130} boyut={110} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 960, top: 200, transform: `translate(-50%,0) scale(${sc})`, opacity: al, fontFamily: ANTON,
        fontSize: 96, color: RENK.lacivert, whiteSpace: "nowrap" }}>NICKEL ALLERGY?</div>
      <Not t={t} bas={K(1, "ask your doctor")} metin="Ask your doctor whether this matters for you" x={960} y={335} hiza="orta" genislik={1100} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S38;

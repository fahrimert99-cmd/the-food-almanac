// Sahne 42 — warfarin: tek olgu raporu; temsili pıhtılaşma sonucu çizimi.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const aKart = eout(ilerle(t, K(1, "64-year-old"), 0.5));
  const pSabit = eout(ilerle(t, K(1, "stable"), 2.6));
  const pDus = eout(ilerle(t, K(2, "results"), 1.6));
  const aHedef = eout(ilerle(t, K(1, "clotting tests"), 0.5));
  const [sb, ab] = pop(t, K(2, "below"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(1, "the juice")} capa={[985, 320]} konum={[760, 160]} metin="POMEGRANATE JUICE" renk={RENK.mercan} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "published")} />}
      {m.baslik && <Baslik t={t} bas={K(0, "warfarin")} metin={m.baslik.satirlar[0]} x={1550} y={185} boyut={110} hiza="orta" renk={RENK.lacivert} />}
      {m.baslik?.not && <Not t={t} bas={K(0, "one published case")} metin={m.baslik.not.toUpperCase()} x={1550} y={260} boyut={32} renk={RENK.altin} agirlik={800} hiza="orta" />}
      <div style={{ position: "absolute", left: 1230, top: 340, width: 640, height: 540, opacity: aKart, background: RENK.kagitAcik,
        border: `3px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <svg width={640} height={540} style={{ fontFamily: INTER, fontWeight: 800 }}>
          <text x={320} y={55} textAnchor="middle" fontSize={32} fill={RENK.lacivert}>WOMAN, 64</text>
          <text x={320} y={95} textAnchor="middle" fontSize={24} fill={RENK.lacivert} fontWeight={600}>clotting test results</text>
          <g opacity={aHedef}>
            <rect x={40} y={170} width={560} height={120} fill={RENK.yesil} opacity={0.2} />
            <text x={52} y={158} fontSize={22} fill={RENK.koyuYesil}>TARGET RANGE</text>
          </g>
          <path d="M 50 235 C 100 205 140 255 190 228 C 240 208 280 245 330 230" fill="none" stroke={RENK.koyuYesil} strokeWidth={8}
            strokeLinecap="round" pathLength={1} strokeDasharray={`${pSabit} 1`} opacity={pSabit > 0 ? 1 : 0} />
          <path d="M 330 230 C 390 232 430 370 580 390" fill="none" stroke={RENK.mercan} strokeWidth={8}
            strokeLinecap="round" pathLength={1} strokeDasharray={`${pDus} 1`} opacity={pDus > 0 ? 1 : 0} />
          <g opacity={eout(ilerle(t, K(2, "stopped"), 0.4))}>
            <line x1={330} x2={330} y1={140} y2={430} stroke={RENK.lacivert} strokeWidth={3} strokeDasharray="10 8" />
            <text x={342} y={458} fontSize={24} fill={RENK.lacivert}>JUICE STOPPED</text>
          </g>
          <text x={52} y={458} fontSize={24} fill={RENK.koyuYesil} opacity={eout(ilerle(t, K(1, "few times"), 0.4))}>FEW TIMES A WEEK</text>
          <text x={600} y={515} textAnchor="end" fontSize={18} fill={RENK.gri} letterSpacing={2}>ILLUSTRATIVE</text>
          <g opacity={ab} transform={`translate(490 340) scale(${sb}) translate(-490 -340)`}>
            <text x={420} y={345} textAnchor="end" fontSize={28} fill={RENK.mercan}>BELOW TARGET</text>
          </g>
        </svg>
      </div>
    </>
  );
};

export default S42;

// Sahne 16 — tansiyon manşeti: üst sayı yaklaşık 3 puan düşük.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUst = K(1, "top number"), t3 = K(1, "3 points"), tSis = K(2, "systolic"), tAtar = K(2, "arteries"), tKalp = K(2, "heart beats");
  const a = eout(ilerle(t, tSis, 0.5));
  // kalp atımı: atardamar duvarına basınç (temsili)
  const atim = t >= tKalp ? Math.max(0, Math.sin((t - tKalp) * Math.PI * 2.4)) : 0;
  const ic = 46 + 14 * atim;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [20, 90, 1760])}>
        <Etiket t={t} bas={K(0, "Blood pressure")} capa={[430, 500]} konum={[380, 250]} renk={RENK.yesil} metin="BLOOD PRESSURE CUFF" />
        <Etiket t={t} bas={K(1, "regular salt")} capa={[800, 770]} konum={[1010, 990 - 60]} renk={RENK.yesil} metin="SALT" bitis={tSis} />
      </Kamera>
      <Baslik t={t} bas={tUst} metin={s.meta.baslik!.satirlar[0]} renk={RENK.lacivert} x={1500} y={170} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={t3} vurgu="≈ –3" not="points lower on average" x={1500} y={250} genislik={440} />
      <Not t={t} bas={K(1, "regular salt")} metin="than with regular salt" x={1500} y={446} hiza="orta" genislik={500} boyut={30} />
      <div style={{ position: "absolute", left: 1500, top: 530, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a,
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 38, color: "#fff", background: RENK.lacivert,
        borderRadius: 999, padding: "10px 34px" }}>SYSTOLIC PRESSURE</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={eout(ilerle(t, tAtar - 0.2, 0.5))}>
          <rect x={1320} y={730 - ic - 20} width={480} height={20} rx={10} fill={RENK.mercan} />
          <rect x={1320} y={730 + ic} width={480} height={20} rx={10} fill={RENK.mercan} />
          <rect x={1320} y={730 - ic} width={480} height={ic * 2} fill={RENK.mercan} opacity={0.16} />
          {[-1, 1].map((y) => [1420, 1560, 1700].map((x) => (
            <path key={`${x}${y}`} d={`M ${x} ${730 + y * 6} L ${x} ${730 + y * (ic - 10)} M ${x - 12} ${730 + y * (ic - 24)} L ${x} ${730 + y * (ic - 8)} L ${x + 12} ${730 + y * (ic - 24)}`}
              stroke={RENK.lacivert} strokeWidth={6} fill="none" strokeLinecap="round" opacity={eout(ilerle(t, K(2, "pressure in"), 0.4))} />
          )))}
          <text x={1800} y={636} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </g>
      </svg>
      <Not t={t} bas={tAtar} metin="pressure in your arteries when your heart beats" x={1560} y={828} hiza="orta" genislik={480} boyut={28} />
    </>
  );
};

export default S16;

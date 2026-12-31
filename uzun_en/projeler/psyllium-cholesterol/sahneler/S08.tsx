import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// bakteri: basit çubuk biçimleri (temsili)
const BAKTERI = [[0, 0, -20], [110, 34, 25], [52, 92, 70]];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSu = K(1, "holds"), tBak = K(1, "broken down"), tUzak = K(2, "far along");
  const aB = eout(ilerle(t, tBak, 0.5)) * sol(t, c[2].bas - 0.1);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1800])}>
        <Etiket t={t} bas={tSu} capa={[640, 470]} konum={[420, 210]} metin="HOLDS ITS WATER" renk={RENK.altin} />
        <Etiket t={t} bas={tUzak} capa={[1640, 410]} konum={[1500, 650]} metin="FAR ALONG THE WAY" renk={RENK.yesil} />
        <Parcaciklar t={t} bas={K(1, "travels")} kaynak={[1040, 560]} hedef={[1760, 400]} adet={60} aralik={0.11} omur={1.8}
          yayilma={20} hedefYayilma={30} kavis={-60} tohum="su" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "gel")} bitis={c[1].bas + 0.6} metin="THE GEL IS THE KEY" x={1320} y={200} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={aB}>
        {BAKTERI.map(([x, y, a], i) => (
          <g key={i} transform={`translate(${1220 + x} ${700 + y + Math.sin(t * 1.6 + i * 2) * 6}) rotate(${a})`}>
            <rect x={-40} y={-17} width={80} height={34} rx={17} fill={RENK.yesil} stroke={RENK.murekkep} strokeWidth={3} />
            <circle cx={-14} r={4} fill="#fff" opacity={0.7} /><circle cx={12} cy={4} r={3} fill="#fff" opacity={0.7} />
          </g>
        ))}
      </svg>
      <Ikon t={t} bas={K(1, "quickly")} bitis={c[2].bas - 0.1} ad="carpi" x={1420} y={750} boyut={92} zemin={RENK.mercan} />
      <Baslik t={t} bas={tBak} bitis={c[2].bas - 0.1} metin="NOT QUICKLY BROKEN DOWN" x={1350} y={870} boyut={48} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "bacteria")} bitis={c[2].bas - 0.1} metin="by gut bacteria" x={1350} y={925} boyut={30} hiza="orta" renk={RENK.gri} font="inter" agirlik={700} />
      <Baslik t={t} bas={K(2, "still be")} metin="STILL HOLDING WATER" x={1300} y={850} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S08;

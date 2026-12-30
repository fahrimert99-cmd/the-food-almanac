// Sahne 8: mikotoksinler; yoğun küf, derine giden iplikler, yayılma.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYay = K(1, "toxins can");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 60 }, (_, i) => {
            const a = random(`m${i}a`) * Math.PI * 2, r = Math.sqrt(random(`m${i}r`));
            const p = eout(ilerle(t, tYay + r * 1.2, 0.9));
            if (p <= 0) return null;
            const hx = 660 + Math.cos(a) * r * 185, hy = 560 + Math.sin(a) * r * 270;
            return <circle key={i} cx={580 + (hx - 580) * p} cy={720 + (hy - 720) * p} r={9} fill={RENK.mercan}
              stroke="#fff" strokeWidth={2} opacity={0.9 * p} />;
          })}
        </svg>
        <Etiket t={t} bas={K(1, "heavy")} capa={[560, 760]} konum={[1170, 830]} metin="HEAVY GROWTH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "gone deep")} capa={[590, 540]} konum={[1180, 640]} metin="THREADS LIKELY DEEP" renk={RENK.altin} />
        <Etiket t={t} bas={tYay} capa={[760, 420]} konum={[1210, 480]} metin="TOXINS CAN SPREAD" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "mycotoxins") - 0.05} metin={s.meta.baslik!.satirlar[0]} x={1860} y={220} boyut={128} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(0, "natural poisons")} metin={s.meta.baslik!.not!} x={1860} y={310} hiza="sag" boyut={38} genislik={820} />
    </>
  );
};

export default S08;

// Sahne 37 — bademler başka bir atıştırmalığın yerini aldı; sonuç tüm değişime ait.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c2 = c[1].bas - 0.2, c3 = c[2].bas - 0.2;
  const [sh, ah] = pop(t, K(0, "Penn State"), 0.5);
  const pHalka = eout(ilerle(t, K(2, "whole swap"), 0.9));
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 60, 1790])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={965} cy={768} rx={540} ry={168} fill="none" stroke={RENK.altin} strokeWidth={7} strokeDasharray="20 14"
            opacity={pHalka} />
        </svg>
        <Etiket t={t} bas={K(0, "almonds took")} capa={[1170, 720]} konum={[1660, 700]} metin="ALMONDS IN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "muffin")} bitis={c3} capa={[830, 650]} konum={[360, 640]} metin="MUFFIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "disappeared")} capa={[800, 690]} konum={[330, 640]} metin="WHAT LEFT THE PLATE" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 140, transform: `scale(${sh})`, transformOrigin: "0 50%", opacity: ah * sol(t, c2) }}>
        <Hap metin="PENN STATE + TORONTO" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(0, "took the place")} bitis={c2} metin="IN PLACE OF" x={64} y={280} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "another snack")} bitis={c2} metin="A SNACK" x={64} y={385} boyut={84} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "not piled")} bitis={c3} metin="NOT PILED" x={64} y={280} boyut={96} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "on top")} bitis={c3} metin="ON TOP" x={64} y={400} boyut={96} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "whole swap")} metin="THE WHOLE" x={64} y={200} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "swap")} metin="SWAP" x={64} y={315} boyut={92} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "not to the almonds")} metin="NOT ALMONDS ALONE" x={64} y={430} boyut={50} renk={RENK.altin} />
    </>
  );
};

export default S37;

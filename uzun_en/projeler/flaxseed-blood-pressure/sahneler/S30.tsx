// Sahne 30 — sert kabuk: bütün tohum çoğu zaman olduğu gibi geçer; öğütmek kabuğu kırar.
import React from "react";
import { Baslik, Etiket, GorselKart, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = c[2].bas - 0.2;
  const haplar = [
    { bas: K(2, "oil"), metin: "THE OIL", renk: RENK.altin, x: 720 },
    { bas: K(2, "plant compounds"), metin: "PLANT COMPOUNDS", renk: RENK.yesil, x: 1140 },
  ];
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "tough outer coat")} bitis={b} capa={[760, 420]} konum={[260, 230]} metin="TOUGH OUTER COAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "pass straight through")} bitis={b} capa={[1280, 470]} konum={[1620, 240]} metin="MAY PASS THROUGH" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Whole")} bitis={b} metin="WHOLE SEED" x={960} y={110} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "Grinding")} metin="GRINDING OPENS IT" x={960} y={110} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <GorselKart t={t} bas={K(2, "breaks")} gorsel="tam/31" kirp={[1290, 340, 1750, 685]} x={1630} y={340} w={380} h={285} aci={3} etiket="GROUND" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 880, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} boyut={34} />
          </div>
        );
      })}
    </>
  );
};

export default S30;

// Sahne 43 — laboratuvar çalışması: derin yağda / havada kızarmış tavuk.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLab = K(0, "laboratory"), tDeep = K(0, "deep-fried"), tAcr = K(0, "acrylamide"), tPah = K(0, "polycyclic");
  const tAir = K(0, "air-fried"), tHeat = K(1, "cooked"), tFav = K(2, "favors"), tFood = K(2, "the food"), tPeople = K(2, "not the people");
  const bit1 = s.cumleler[1].bas - 0.15, bit2 = K(2, "favors") - 0.2;
  // sol üstteki boş kâğıda yerleşir (tencerenin kenarına binmez)
  const cip = (bas: number, metin: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 60, top: y, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al * sol(t, bit1) }}>
        <Hap metin={metin} renk={RENK.mercan} boyut={21} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])}>
        <Etiket t={t} bas={tDeep} bitis={bit1} capa={[1420, 640]} konum={[1700, 880]} metin="DEEP-FRIED" renk={RENK.mercan} />
        <Etiket t={t} bas={tAir} bitis={bit1} capa={[520, 500]} konum={[220, 880]} metin="AIR-FRIED" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tLab} />}
      <Baslik t={t} bas={tAcr - 0.3} bitis={bit1} metin="MORE IN DEEP-FRIED" x={60} y={138} boyut={56} renk={RENK.lacivert} />
      {cip(tAcr, "ACRYLAMIDE", 176)}
      {cip(tPah, "POLYCYCLIC AROMATIC HYDROCARBONS", 222)}
      <Baslik t={t} bas={tHeat} bitis={bit2} metin="HIGH HEAT" x={60} y={180} boyut={104} renk={RENK.mercan} />
      <Ikon t={t} bas={tFav} ad="onay" x={500} y={170} boyut={80} />
      <Baslik t={t} bas={tFav} metin="FAVORS THE" x={60} y={170} boyut={80} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tFav + 0.18} metin="AIR FRYER" x={60} y={260} boyut={80} renk={RENK.koyuYesil} />
      {[{ bas: tFood, metin: "MEASURED: FOOD", x: 620, r: RENK.yesil }, { bas: tPeople, metin: "NOT PEOPLE", x: 1360, r: RENK.mercan }].map((o) => {
        const a = eout(ilerle(t, o.bas, 0.4));
        return (
          <div key={o.metin} style={{ position: "absolute", left: o.x, top: 900, opacity: a, transform: `translate(-50%,-50%) translateY(${(1 - a) * 14}px)` }}>
            <Hap metin={o.metin} renk={o.r} boyut={32} />
          </div>
        );
      })}
    </>
  );
};

export default S43;

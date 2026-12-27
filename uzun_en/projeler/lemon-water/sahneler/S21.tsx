// Sahne 21: ekmekle su, siyah çay, limon suyu denemesi
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, Hap, pop, sol } from "../kutuphane";

// Konumlu, yaylanarak gelen hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBulgu = K(0, "interesting finding"), tYemek = K(0, "lemon juice with food");
  const tArastir = K(1, "French"), tGonul = K(1, "healthy volunteers"), tEkmek = K(1, "bread");
  const tSu = K(1, "water"), tCay = K(1, "black tea"), tLimon = K(1, "diluted lemon juice"), tGun = K(1, "different days");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [40, 24, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={tSu} capa={[440, 560]} konum={[440, 215]} metin="WATER" renk={RENK.lacivert} boyut={32} />
        <Etiket t={t} bas={tCay} capa={[960, 560]} konum={[960, 215]} metin="BLACK TEA" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={tLimon} capa={[1470, 650]} konum={[1470, 215]} metin="DILUTED LEMON JUICE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tBulgu} bitis={tArastir - 0.2} metin="ONE INTERESTING FINDING" x={960} y={160} boyut={78} renk={RENK.koyuYesil} hiza="orta" />
      <Cip t={t} bas={tYemek} bitis={tGonul - 0.2} x={960} y={935} metin="LEMON JUICE WITH FOOD" boyut={28} />
      <Cip t={t} bas={tGonul} x={790} y={110} metin="HEALTHY VOLUNTEERS" renk={RENK.yesil} />
      <Cip t={t} bas={tEkmek} x={1240} y={110} metin="WITH BREAD" />
      <Cip t={t} bas={tGun} x={960} y={930} metin="ON DIFFERENT DAYS" renk={RENK.lacivert} boyut={28} />
    </>
  );
};

export default S21;

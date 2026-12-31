// Sahne 13 — Toronto denemesi: kim katıldı, chia tedaviye ek.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Uydurma yazı/işaretleri zemin rengiyle örten yama
const Yama: React.FC<{ x: number; y: number; rx: number; ry: number; renk: string }> = ({ x, y, rx, ry, renk }) => (
  <div style={{ position: "absolute", left: x - rx, top: y - ry, width: rx * 2, height: ry * 2,
    background: `radial-gradient(closest-side, ${renk} 0%, ${renk} 72%, transparent 100%)` }} />
);

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Yama x={562} y={551} rx={66} ry={24} renk="#72767c" />
        <Yama x={566} y={593} rx={30} ry={24} renk="#6c7076" />
        <Yama x={657} y={676} rx={40} ry={20} renk="#f6f5f1" />
        <Etiket t={t} bas={K(1, "medicines")} capa={[660, 560]} konum={[380, 400]} renk={RENK.koyuYesil} metin="USUAL CARE" />
        <Etiket t={t} bas={K(2, "chia")} capa={[1520, 620]} konum={[1650, 400]} renk={RENK.koyuYesil} metin="CHIA ADDED" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "trial")} />
      <BaslikBlok t={t} bas={K(0, "Toronto")} bitis={K(1, "Twenty") - 0.15} satirlar={["TORONTO"]} x={960} y={230} boyut={150} hiza="orta" />
      <Liste t={t} x={620} y={130} aralik={72} boyut={36} isaret="nokta" ogeler={[
        { bas: K(1, "Twenty"), metin: "20 people", bitis: K(2, "So") - 0.15 },
        { bas: K(1, "type 2"), metin: "Well-controlled type 2 diabetes", bitis: K(2, "So") - 0.15 },
        { bas: K(1, "64"), metin: "Average age 64", bitis: K(2, "So") - 0.15 },
      ]} />
      <BaslikBlok t={t} bas={K(2, "addition")} satirlar={["AN ADDITION,", "NOT A REPLACEMENT"]} x={960} y={160} boyut={94} hiza="orta"
        renkler={[RENK.koyuYesil, RENK.mercan]} />
    </>
  );
};

export default S13;

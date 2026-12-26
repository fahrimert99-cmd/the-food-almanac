// Sahne 44 — üçüncü adım: et, balık, tavuk; hem demir ve bitkisel demire yardım.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHeme = K(2, "heme iron"), tHelp = K(2, "help the body"), tPlant = K(2, "plant iron");
  const [sc, al] = pop(t, K(0, "Three"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(1, "poultry")} capa={[800, 500]} konum={[330, 560]} metin="POULTRY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "fish")} capa={[1180, 700]} konum={[1665, 800]} metin="FISH" renk={RENK.altin} />
        <Etiket t={t} bas={tPlant} capa={[800, 780]} konum={[310, 850]} metin="PLANT IRON" renk={RENK.yesil} />
        <Parcaciklar t={t} bas={tHelp} kaynak={[950, 520]} hedef={[850, 780]} kavis={-80} adet={30} aralik={0.09} tohum="s44" />
      </Kamera>
      <div style={{ position: "absolute", left: 70, top: 130, width: 120, height: 120, borderRadius: "50%", background: RENK.koyuYesil,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 72,
        transform: `scale(${sc})`, opacity: al }}>3</div>
      <BaslikBlok t={t} bas={K(1, "meat")} bitis={tHeme - 0.2} satirlar={["MEAT, FISH", "OR POULTRY"]} x={220} y={170} boyut={80} />
      <Not t={t} bas={K(1, "if they suit")} bitis={tHeme - 0.2} metin="if they suit you" x={224} y={310} />
      <BaslikBlok t={t} bas={tHeme} satirlar={["HEME IRON"]} x={220} y={190} boyut={92} />
      <Not t={t} bas={K(2, "much less affected")} metin="much less affected" x={224} y={256} boyut={36} />
      <Not t={t} bas={tHelp} metin="+ helps absorb plant iron" x={224} y={314} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S44;

// Sahne 20 — doymamış yağlar: iki tür, sonra LDL sıralaması.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSira = K(2, "cheese did"), tIki = K(3, "Both");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "olive oil")} capa={[500, 500]} konum={[790, 330]} metin="OLIVE OIL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "walnuts")} capa={[270, 650]} konum={[200, 430]} metin="WALNUTS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "sunflower")} capa={[760, 760]} konum={[850, 570]} metin="SUNFLOWER SEEDS" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={["UNSATURATED", "FATS"]} x={1450} y={200} boyut={112} hiza="orta" bitis={tIki - 0.3} />
      <div style={{ opacity: sol(t, tSira - 0.4) }}>
        <Baslik t={t} bas={K(0, "Monounsaturated")} metin="MONOUNSATURATED" x={1450} y={510} boyut={60} renk={RENK.altin} hiza="orta" />
        <Not t={t} bas={K(0, "olive oil")} metin="olive oil" x={1450} y={552} boyut={36} hiza="orta" genislik={600} />
        <Baslik t={t} bas={K(1, "Polyunsaturated")} metin="POLYUNSATURATED" x={1450} y={700} boyut={60} renk={RENK.altin} hiza="orta" />
        <Not t={t} bas={K(1, "walnuts")} metin="walnuts · sunflower seeds · soybean oil" x={1450} y={742} boyut={34} hiza="orta" genislik={800} />
      </div>
      <Not t={t} bas={tSira} metin="LDL, lowest to highest" x={1120} y={450} boyut={34} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1120} y={530} aralik={110} boyut={46} genislik={720} ogeler={[
        { bas: K(2, "not as well"), metin: "UNSATURATED FATS", renk: RENK.koyuYesil },
        { bas: tSira, metin: "CHEESE", renk: RENK.altin },
        { bas: K(2, "butter"), metin: "BUTTER", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={tIki} satirlar={["BOTH ARE", "TRUE"]} x={1450} y={200} boyut={112} hiza="orta" />
    </>
  );
};

export default S20;

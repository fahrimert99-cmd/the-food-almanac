// Sahne 26 — küçük çalışma uyarısı ve pratik kural.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKural = K(1, "rule of thumb"), tKol = K(2, "For cholesterol");
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(2, "clear apple juice")} capa={[1120, 360]} konum={[1520, 300]} metin="CLEAR JUICE" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "eating an apple")} capa={[800, 760]} konum={[350, 700]} metin="THE APPLE" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "small")} bitis={tKol - 0.3} satirlar={["SMALL", "STUDY"]} x={80} y={250} boyut={110} />
      <Liste t={t} x={80} y={500} aralik={90} boyut={32} genislik={600} isaret="nokta" ogeler={[
        { bas: K(0, "healthy people"), metin: "Healthy people", renk: RENK.altin, bitis: tKol - 0.3 },
        { bas: K(0, "trends"), metin: "Some only trends", renk: RENK.altin, bitis: tKol - 0.3 },
      ]} />
      <Baslik t={t} bas={tKural} metin="RULE OF THUMB" x={1600} y={180} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "same thing")} vurgu="NOT THE SAME" not="for cholesterol" x={1600} y={520} genislik={480} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S26;

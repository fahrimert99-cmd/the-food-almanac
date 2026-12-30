// Sahne 13 — kontrollü beslenme çalışması.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={K(1, "provided the food")} capa={[380, 620]} konum={[320, 310]} metin="FOOD PROVIDED" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "controlled")} satirlar={["CONTROLLED", "FEEDING STUDY"]} x={60} y={100} boyut={76} />
      <Liste t={t} isaret="onay" x={1080} y={110} aralik={80} boyut={34} genislik={700} ogeler={[
        { bas: K(1, "not have to rely"), metin: "No reliance on memory" },
        { bas: K(2, "tighter test"), metin: "A much tighter test", renk: RENK.altin },
      ]} />
    </>
  );
};
export default S13;

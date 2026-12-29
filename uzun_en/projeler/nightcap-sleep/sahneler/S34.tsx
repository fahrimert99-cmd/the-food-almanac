// Sahne 34 — etki küçüktü; normal bira fark yaratmadı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "Regular strength")} capa={[730, 560]} konum={[380, 420]} renk={RENK.altin} metin="REGULAR BEER" />
        <Etiket t={t} bas={K(1, "alcohol-free beer")} capa={[1150, 500]} konum={[1560, 330]} renk={RENK.altin} metin="ALCOHOL-FREE BEER" />
      </Kamera>
      <Liste t={t} x={1350} y={180} genislik={540} boyut={36} aralik={108} isaret="nokta" ogeler={[
        { bas: K(0, "small"), metin: "Small effect", bitis: gec },
        { bas: K(0, "faded"), metin: "Faded within a day", bitis: gec },
        { bas: K(0, "lunch"), metin: "Taken with lunch", bitis: gec },
        { bas: K(0, "not at bedtime"), metin: "Not at bedtime", renk: RENK.mercan, bitis: gec },
      ]} />
      <BaslikBlok t={t} bas={K(1, "no difference")} satirlar={["NO", "DIFFERENCE"]} x={70} y={190} boyut={100} />
    </>
  );
};

export default S34;

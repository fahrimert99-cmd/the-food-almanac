// Sahne 13 — yağsız doku farkı (+1.4 kg) ve "yağsız doku" ne demek.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1820])}>
        <Etiket t={t} bas={K(0, "creatine")} capa={[900, 540]} konum={[1020, 130]} metin="CREATINE GROUPS" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "1.4")} vurgu={m.baslik?.vurgu ?? ""} x={1540} y={150} genislik={520} boyut={130} />
      <BaslikBlok t={t} bas={K(0, "lean")} satirlar={m.baslik?.satirlar ?? []} x={1540} y={420} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "roughly")} metin={m.baslik?.not ?? ""} x={1540} y={490} hiza="orta" genislik={640} boyut={34} />
      <Liste t={t} x={1370} y={580} aralik={86} boyut={38} genislik={500} isaret="carpi" ogeler={[
        { bas: K(1, "fat"), metin: "Not fat", renk: RENK.mercan },
        { bas: K(1, "bone"), metin: "Not bone", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1370} y={752} aralik={86} boyut={38} genislik={500} isaret="onay" ogeler={[
        { bas: K(1, "water"), metin: "Includes water" },
        { bas: K(1, "muscle") - 0.1, metin: "Includes muscle" },
      ]} />
    </>
  );
};

export default S13;

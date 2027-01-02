// Sahne 23 — "neden kanıt değil": tarif kutusu ve et; karıştırıcı etkenler ve hafıza.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, kameraYolu, kelimeZamani, RENK, SP, Liste } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKisi = K(1, "People"), tHat = K(1, "remembering");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "well done meat")} capa={[1500, 690]} konum={[1640, 960 - 70]} metin="WELL DONE MEAT" renk={RENK.mercan} boyut={28} />
        <Etiket t={t} bas={tHat} capa={[640, 520]} konum={[330, 210]} metin="WHAT DID YOU COOK?" renk={RENK.altin} boyut={28} />
        <Ikon t={t} bas={K(1, "is hard")} ad="soru" x={780} y={520} zemin={RENK.altin} boyut={100} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "modest")} satirlar={["MODEST", "ASSOCIATION"]} x={1860} y={150} boyut={92} hiza="sag" />
      <Liste t={t} x={1330} y={310} aralik={60} boyut={30} isaret="carpi" genislik={620}
        ogeler={[{ bas: K(0, "not proof"), metin: "NOT PROOF OF CAUSE", renk: RENK.mercan }]} />
      <Liste t={t} x={1330} y={370} aralik={60} boyut={28} isaret="nokta" genislik={620}
        ogeler={[
          { bas: tKisi + 1.9, metin: "Other differences", renk: RENK.lacivert },
          { bas: tHat, metin: "Memory is imperfect", renk: RENK.lacivert },
        ]} />
    </>
  );
};

export default S23;

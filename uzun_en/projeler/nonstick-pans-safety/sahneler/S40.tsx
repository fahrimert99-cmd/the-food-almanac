// Sahne 40: fazla demir herkese iyi değil — hemokromatozda doktora sor.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tH = K(1, "hemochromatosis");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(1, "ask your doctor")} capa={[285, 700]} konum={[320, 905]} metin="ASK YOUR DOCTOR" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "cooking this way")} capa={[800, 640]} konum={[1150, 905]} metin="BEFORE COOKING OFTEN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Extra iron")} bitis={tH - 0.25} metin="EXTRA IRON:" x={70} y={100} boyut={86} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "isn't good")} bitis={tH - 0.25} metin="NOT FOR EVERYONE" x={70} y={205} boyut={86} renk={RENK.mercan} />
      <Baslik t={t} bas={tH} metin="HEMOCHROMATOSIS" x={70} y={100} boyut={92} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "stores too much")} metin="The body stores too much iron" x={74} y={170} genislik={900} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S40;

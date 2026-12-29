// Sahne 40 — süt ürünü eklenen evler: ~1/3 daha az kırık, biraz daha az düşme; kalça kırığı –%46.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "A later") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "added dairy")} capa={[420, 590]} konum={[200, 900]} metin="ADDED DAIRY" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "a third")} bitis={gec} vurgu="≈ 1/3" not="fewer fractures" x={1440} y={250} genislik={520} boyut={150} renk={RENK.yesil} />
      <AdimAkisi t={t} x={1440} y={gec > t ? 610 : 2000} boyut={34} numarali={false}
        adimlar={[{ bas: K(0, "somewhat"), metin: "SOMEWHAT FEWER FALLS", renk: RENK.yesil }]} />
      <AdimAkisi t={t} x={1440} y={t >= gec ? 250 : -200} boyut={30} numarali={false}
        adimlar={[{ bas: K(1, "A later"), metin: "A LATER LOOK", renk: RENK.lacivert }]} />
      <VurguRozet t={t} bas={K(1, "46")} vurgu="–46%" not="with added dairy foods" x={1440} y={600} genislik={520} boyut={150} />
      <BaslikBlok t={t} bas={K(1, "hip fractures")} satirlar={["HIP FRACTURES"]} x={1440} y={460} boyut={110} hiza="orta" />
    </>
  );
};

export default S40;

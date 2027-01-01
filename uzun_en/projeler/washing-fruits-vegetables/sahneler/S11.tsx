// Sahne 11 — önce eller: 20 saniye, önce ve sonra.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSure = K(1, "20 seconds"), tIlik = K(1, "warm water"), tSabun = K(1, "soap");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={tIlik} metin="WARM WATER" capa={[535, 260]} konum={[1320, 560]} renk={RENK.mercan} />
        <Etiket t={t} bas={tSabun} metin="SOAP" capa={[610, 600]} konum={[1300, 690]} renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "hands")} metin="HANDS FIRST" x={1500} y={190} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tSure} vurgu="20 SEC" not={s.meta.baslik?.not} x={1500} y={290} />
      <AdimAkisi t={t} x={1500} y={850} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "before"), metin: "BEFORE", renk: RENK.yesil },
        { bas: K(1, "after"), metin: "AFTER", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S11;

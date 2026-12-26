// Sahne 47: dondurulmuş olur, kurutulmuşta eklenmiş şekere dikkat.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(1, "frozen unsweetened")} capa={[720, 420]} konum={[1130, 470]} metin="FROZEN, UNSWEETENED" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "dried cherries")} capa={[1000, 850]} konum={[1350, 720]} metin="DRIED CHERRIES" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={0} vurgu="2" x={1050} y={150} genislik={130} boyut={90} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "frozen")} satirlar={s.meta.baslik!.satirlar} x={1160} y={200} boyut={112} />
      <Not t={t} bas={K(1, "easy stand-in")} bitis={K(2, "Watch") - 0.1} metin="An easy stand-in out of season" x={1165} y={560} boyut={36} />
      <Ikon t={t} bas={K(2, "added sugar")} ad="uyari" x={1190} y={857} zemin={RENK.mercan} boyut={76} />
      <Not t={t} bas={K(2, "added sugar")} metin="OFTEN ADDED SUGAR" x={1250} y={833} boyut={38} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S47;

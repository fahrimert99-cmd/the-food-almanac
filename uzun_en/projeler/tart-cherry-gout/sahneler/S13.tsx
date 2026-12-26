// Sahne 13: beş saat sonra kanda düşüş, idrarda artış.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 40, 1820])}>
        <Etiket t={t} bas={K(1, "urine")} capa={[975, 690]} konum={[860, 320]} metin="MORE IN URINE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Five hours")} satirlar={b?.satirlar ?? ["5 HOURS", "LATER"]} x={1500} y={230} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "15 percent")} vurgu={b?.vurgu ?? "–15%"} not={b?.not} x={1500} y={440} genislik={520} boyut={140} />
      <Not t={t} bas={K(1, "clearing")} metin="A hint the body was clearing it" x={1500} y={710} hiza="orta" boyut={32} genislik={640} />
      <Not t={t} bas={K(2, "excitement")} metin="Where the excitement began" x={1500} y={800} hiza="orta" boyut={36} genislik={640}
        renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S13;

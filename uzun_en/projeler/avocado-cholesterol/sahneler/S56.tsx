// Sahne 56 — eklemek: küçük düşüş. Avokado solda, bulgular sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYag = K(0, "did not reduce");
  const pYag = eout(ilerle(t, tYag, 0.5));
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "one avocado a day")} capa={[520, 390]} konum={[560, 190]} metin="ONE A DAY" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Added")} satirlar={["ADD IT:"]} x={1500} y={220} boyut={104} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "only a little")} satirlar={["SMALL DROP"]} x={1500} y={336} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(0, "about 2.5")} vurgu="≈ 2.5" not="LDL points · largest trial" x={1500} y={440} genislik={480} boyut={130} />
      {pYag > 0 && (
        <div style={{ opacity: pYag }}>
          <Hap metin="BELLY FAT: NOT REDUCED" renk={RENK.mercan} style={{ position: "absolute", left: 1290, top: 730 }} />
        </div>
      )}
      <Ikon t={t} bas={tYag} ad="carpi" x={1225} y={760} boyut={72} zemin={RENK.mercan} />
    </>
  );
};

export default S56;

// Sahne 2 — içecek ile kâse yan yana: çalışma kazein içeceği kullandı, lor değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYari = K(1, "half that dose");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "casein")} capa={[720, 520]} konum={[330, 420]} metin="CASEIN DRINK" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "not cottage cheese")} capa={[1200, 700]} konum={[1500, 500]} metin="NOT WHAT THEY DRANK" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={K(0, "not cottage cheese") + 0.3} ad="carpi" x={1270} y={645} zemin={RENK.mercan} boyut={84} />
      <BaslikBlok t={t} bas={K(0, "purified")} bitis={tYari - 0.2} satirlar={["PURIFIED", "MILK PROTEIN"]} x={70} y={170} boyut={72} />
      <BaslikBlok t={t} bas={tYari} satirlar={["HALF", "THE DOSE"]} x={70} y={170} boyut={88} />
      <VurguRozet t={t} bas={K(1, "did not clearly")} vurgu="20 g" not="did not clearly work" x={1600} y={180} renk={RENK.mercan} genislik={420} />
    </>
  );
};

export default S02;

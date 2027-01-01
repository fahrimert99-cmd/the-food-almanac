import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1790])}>
        <Etiket t={t} bas={K(1, "package")} capa={[820, 690]} konum={[430, 550]} metin="1 LB PACKAGE" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "bottom shelf")} capa={[455, 880]} konum={[310, 770]} metin="BOTTOM SHELF" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "one small") - 0.3, 0.6))} taraf="sag" genislik={760} />
      <BaslikBlok t={t} bas={K(0, "one small")} satirlar={["ONE SMALL", "HABIT"]} x={1640} y={200} boyut={92} hiza="orta" />
      <Liste t={t} x={1410} y={420} aralik={92} boyut={38} genislik={480} isaret="sayi" ogeler={[
        { bas: K(1, "freezer"), metin: "Out of the freezer" },
        { bas: K(1, "plate"), metin: "Onto a plate" },
        { bas: K(1, "refrigerator"), metin: "Into the fridge" },
      ]} />
      <VurguRozet t={t} bas={K(2, "Tomorrow evening")} vurgu="TOMORROW" not="evening: ready to cook" x={1640} y={730}
        renk={RENK.koyuYesil} genislik={440} boyut={72} />
    </>
  );
};

export default S56;

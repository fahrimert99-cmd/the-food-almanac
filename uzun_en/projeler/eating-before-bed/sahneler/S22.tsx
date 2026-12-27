// Sahne 22 — yatmaya yakın: melatonin 3,5 kat, insülin ~%7 az, glukoz ~%8 fazla.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIns = K(1, "Insulin");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(0, "bedtime")} capa={[240, 730]} konum={[300, 920]} metin="NEAR BEDTIME" renk={RENK.altin} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={["CLOSE TO", "BEDTIME"]} x={1420} y={220} boyut={128} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "three and a half")} bitis={tIns - 0.25} vurgu="3.5×" not="higher melatonin levels" x={1420} y={520} genislik={480} boyut={150} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "7 percent")} vurgu="≈ –7%" not="lower insulin output" x={1210} y={520} genislik={380} boyut={108} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "8 percent")} vurgu={`≈ ${s.meta.baslik?.vurgu ?? "+8%"}`} not="higher glucose after the drink" x={1640} y={520} genislik={420} boyut={108} renk={RENK.mercan} />
    </>
  );
};

export default S22;

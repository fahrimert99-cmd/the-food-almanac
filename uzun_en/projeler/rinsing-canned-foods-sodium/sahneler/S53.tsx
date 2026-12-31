// Sahne 53 — özet: fasulyede –41%, diğer sebzelerde 9–20%.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKalan = K(2, "much of the sodium");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Etiket t={t} bas={K(0, "bean test")} capa={[560, 700]} konum={[250, 880]} metin="BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Corn")} capa={[1500, 780]} konum={[1520, 915]} metin="CORN · PEAS · GREEN BEANS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.15} bitis={tKalan - 0.15} metin="THE BEAN TEST" x={70} y={130} boyut={60} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "41 percent")} vurgu="–41%" not="sodium, drained + rinsed" x={1350} y={130} genislik={390} boyut={120} />
      <Baslik t={t} bas={K(0, "mostly through")} bitis={tKalan - 0.15} metin="mostly from draining" x={72} y={195} boyut={34}
        renk={RENK.koyuYesil} font="inter" />
      <VurguRozet t={t} bas={K(1, "9 to 20")} vurgu="9–20%" not="other vegetables" x={1720} y={150} genislik={290} boyut={86} renk={RENK.yesil} />
      <Baslik t={t} bas={tKalan} metin="MUCH SODIUM" x={1860} y={400} hiza="sag" boyut={86} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "stays behind")} metin="STAYS BEHIND" x={1860} y={505} hiza="sag" boyut={86} renk={RENK.mercan} />
    </>
  );
};

export default S53;

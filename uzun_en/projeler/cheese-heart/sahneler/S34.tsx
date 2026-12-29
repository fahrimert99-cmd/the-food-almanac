// Sahne 34 — değiştirme: süt yağı yerine çoklu doymamış yağ (–%24), tam tahıl (–%28).
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1780])}>
        <Etiket t={t} bas={K(0, "dairy fat")} capa={[240, 820]} konum={[520, 900]} metin="DAIRY FAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "polyunsaturated")} capa={[850, 830]} konum={[1110, 875]} metin="POLYUNSATURATED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "Whole grains")} capa={[400, 550]} konum={[470, 160]} metin="WHOLE GRAINS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "swapping")} satirlar={["THE SWAP"]} x={1460} y={200} boyut={110} hiza="orta" />
      <AdimAkisi t={t} x={1460} y={335} boyut={26} numarali={false} adimlar={[
        { bas: K(0, "dairy fat"), metin: "DAIRY FAT", renk: RENK.mercan },
        { bas: K(0, "polyunsaturated"), metin: "POLYUNSATURATED", renk: RENK.yesil },
      ]} />
      <VurguRozet t={t} bas={K(0, "24")} vurgu="–24%" not="lower cardiovascular risk" x={1460} y={420} genislik={560} boyut={130} />
      <VurguRozet t={t} bas={K(1, "28")} vurgu="–28%" not="whole grains instead" x={1460} y={670} genislik={560} boyut={110} renk={RENK.yesil} />
      <Not t={t} bas={K(0, "linked")} metin="a link, not proof" x={1660} y={895} hiza="orta" genislik={500} boyut={30} renk={RENK.gri} />
    </>
  );
};

export default S34;

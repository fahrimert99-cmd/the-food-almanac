// Sahne 13 — kahve bir saat bekleyince.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFayda = K(0, "useful part"), tBekle = K(1, "coffee waited"), tSaat = K(1, "one hour");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={tBekle} capa={[760, 250]} konum={[1010, 170]} metin="COFFEE WAITS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "water alone")} capa={[370, 700]} konum={[190, 930]} metin="WATER ALONE" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, tFayda - 0.2, 0.6))} genislik={780} />
      <Not t={t} bas={tFayda} metin="THE USEFUL PART" x={1500} y={130} hiza="orta" genislik={600} renk={RENK.altin} agirlik={800} />
      <Baslik t={t} bas={tSaat - 0.1} metin="ONE HOUR" x={1500} y={260} boyut={128} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tSaat + 0.15} metin="LATER" x={1500} y={405} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      <AdimAkisi t={t} x={1470} y={570} boyut={28} numarali={false} adimlar={[
        { bas: tSaat + 0.3, metin: "PILL + WATER", renk: RENK.yesil },
        { bas: tSaat + 0.7, metin: "COFFEE", renk: RENK.altin },
      ]} />
      <VurguRozet t={t} bas={K(1, "similar")} vurgu="≈ WATER" not="similar to water alone" x={1500} y={680} genislik={480} renk={RENK.yesil} />
    </>
  );
};

export default S13;

// Sahne 11 — tableti üç farklı şekilde alma.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUc = K(0, "three ways"), tSu = K(1, "water"), tKahve = K(2, "coffee"), tSonra = K(3, "water first");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 45, 1800])}>
        <Etiket t={t} bas={tSu} capa={[390, 420]} konum={[240, 170]} metin="WATER" renk={RENK.yesil} />
        <Etiket t={t} bas={tKahve} capa={[680, 700]} konum={[640, 170]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "one hour")} capa={[870, 470]} konum={[1020, 300]} metin="1 HOUR" renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, tUc - 0.2, 0.6))} genislik={860} />
      <Baslik t={t} bas={tUc} metin="THREE WAYS" x={1500} y={180} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "separate")} metin="on separate occasions" x={1500} y={260} hiza="orta" genislik={600} />
      <Liste t={t} x={1180} y={370} aralik={130} boyut={38} genislik={700} ogeler={[
        { bas: tSu, metin: "WITH WATER", renk: RENK.yesil },
        { bas: tKahve, metin: "WITH COFFEE", renk: RENK.altin },
        { bas: tSonra, metin: "WATER, COFFEE 1 HOUR LATER", renk: RENK.koyuYesil },
      ]} />
      <VurguRozet t={t} bas={K(4, "tracked")} vurgu="4 HOURS" not="hormone tracked in blood" x={1500} y={770} genislik={480} boyut={72} />
    </>
  );
};

export default S11;

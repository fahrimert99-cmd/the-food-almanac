import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }} />
      <Kamera gorsel="tam/06" sinirla={false} pencere={kameraYolu(t, s.sure, [-200, -20, 2040], [-160, 0, 1990])}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, boxShadow: "inset 0 0 80px 40px #F6F3EC" }} />
        <Etiket t={t} bas={K(0, "fiber powders")} capa={[640, 600]} konum={[1180, 360]} metin="FIBER POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "capsules")} capa={[1110, 870]} konum={[1590, 935]} metin="CAPSULES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "main ingredient")} metin="SOLD AS" x={60} y={300} boyut={30} renk={RENK.altin} font="inter" agirlik={800} aralik={6} />
      <Liste t={t} x={60} y={350} aralik={120} boyut={36} genislik={520} isaret="nokta" ogeler={[
        { bas: K(0, "Metamucil"), metin: "Metamucil", renk: RENK.lacivert },
        { bas: K(0, "store-brand"), metin: "Store-brand powders", renk: RENK.altin },
        { bas: K(1, "plain husk"), metin: "Plain husk", renk: RENK.koyuYesil },
        { bas: K(1, "capsules"), metin: "Capsules", renk: RENK.yesil },
      ]} />
      <Baslik t={t} bas={K(2, "remedy")} metin="A REMEDY FOR" x={1340} y={140} boyut={56} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "constipation")} metin="CONSTIPATION" x={1340} y={240} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S06;

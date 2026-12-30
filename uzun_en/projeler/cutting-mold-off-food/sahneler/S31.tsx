// Sahne 31 — rendelenmiş, dilimlenmiş, ufalanmış peynir atılır.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tR = K(1, "shredded"), tAlet = K(2, "cutting tool");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={tR} capa={[430, 590]} konum={[200, 440]} metin="SHREDDED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "sliced")} capa={[660, 720]} konum={[840, 920]} metin="SLICED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "crumbled")} capa={[950, 590]} konum={[1080, 390]} metin="CRUMBLED" renk={RENK.mercan} />
        <Etiket t={t} bas={tAlet} capa={[500, 270]} konum={[850, 170]} metin="CUTTING TOOL" renk={RENK.lacivert} />
        <Parcaciklar t={t} bas={K(2, "spread")} kaynak={[500, 380]} hedef={[520, 620]} kavis={-80} renk="#5F7F5A" adet={20} boyut={8}
          hedefYayilma={220} tohum="s31" />
      </Kamera>
      <Baslik t={t} bas={K(0, "that shape")} metin="THAT SHAPE" renk={RENK.lacivert} x={1860} y={340} boyut={104} hiza="sag" bitis={tR - 0.25} />
      <BaslikBlok t={t} bas={tR} satirlar={["SHREDDED", "OR SLICED?"]} x={1860} y={290} boyut={104} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "thrown")} vurgu="TOSS" x={1620} y={500} renk={RENK.mercan} genislik={420} boyut={140} />
      <Not t={t} bas={K(1, "even")} metin="even if it's a hard variety" x={1860} y={720} hiza="sag" genislik={620} boyut={36} />
    </>
  );
};

export default S31;

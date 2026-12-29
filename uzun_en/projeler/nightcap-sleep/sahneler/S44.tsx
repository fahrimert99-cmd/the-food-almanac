// 1. fikir: iki haftalık deneme, sağda adımlar.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(2, "evening")} capa={[920, 270]} konum={[560, 190]} metin="SKIP IT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "jot")} capa={[560, 800]} konum={[260, 900]} metin="YOUR NOTES" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "One")} vurgu="IDEA 1" x={1520} y={120} genislik={300} boyut={64} />
      <Baslik t={t} bas={K(1, "two week")} metin={s.meta.baslik!.satirlar[0]} x={1520} y={330} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1190} y={430} aralik={90} boyut={38} genislik={680} ogeler={[
        { bas: K(2, "Skip"), metin: "Skip the evening drink" },
        { bas: K(2, "when you woke"), metin: "Note when you woke" },
        { bas: K(2, "how rested"), metin: "Note how rested you feel" },
      ]} />
      <Not t={t} bas={K(3, "own notes")} metin="Your own notes can be more convincing than any study." x={1520} y={750} hiza="orta" genislik={620} boyut={36} agirlik={800} renk={RENK.lacivert} />
    </>
  );
};

export default S44;

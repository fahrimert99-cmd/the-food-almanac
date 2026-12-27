// Sahne 6 — bir kupa: gram, şeker, lif, sonunda kalori.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tSon = K(1, "sweet");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1780])}>
        <Etiket t={t} bas={K(0, "148 grams")} capa={[600, 300]} konum={[950, 180]} metin="ABOUT 148 g" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one cup")} metin={b.satirlar[0]} x={1530} y={260} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1280} y={420} aralik={110} boyut={44} genislik={600} isaret="nokta" ogeler={[
        { bas: K(0, "15 grams"), metin: "≈ 15 g sugar", renk: RENK.altin, bitis: tSon - 0.2 },
        { bas: K(0, "between 3"), metin: "3–4 g fiber", renk: RENK.yesil, bitis: tSon - 0.2 },
      ]} />
      <Baslik t={t} bas={tSon} metin="SWEET, YET" x={1530} y={420} boyut={64} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "modest")} vurgu={b.vurgu!} not={b.not} x={1530} y={495} genislik={480} boyut={150} />
    </>
  );
};

export default S06;

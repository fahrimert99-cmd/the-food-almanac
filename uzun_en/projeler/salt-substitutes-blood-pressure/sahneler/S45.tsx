// Sahne 45 — lite tuzda hâlâ sodyum var: 290 mg, sofra tuzunda yaklaşık 590 mg.
import React from "react";
import { Etiket, Baslik, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "quarter teaspoon")} capa={[460, 690]} konum={[1040, 880]} metin="QUARTER TEASPOON" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not sodium free")} metin={b.satirlar[0]} x={1550} y={200} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "sodium")} metin={b.satirlar[1]} x={1550} y={318} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "290")} vurgu={b.vurgu!} not="mg sodium · lite salt" x={1375} y={430} genislik={330} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "590")} vurgu="≈590" not="mg · table salt" x={1725} y={430} genislik={330} renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "twice")} metin="TWICE AS MUCH?" x={1550} y={700} boyut={72} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "undo")} metin="SAVINGS UNDONE" x={1550} y={790} boyut={72} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S45;

import React from "react";
import { Baslik, CubukGrafik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(1, "pistachios")} metin="PISTACHIOS" capa={[800, 720]} konum={[960, 420]} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Salt")} metin="SALT" x={1470} y={220} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "ounce")} metin="sodium per ounce, roasted pistachios" x={1470} y={305} hiza="orta" genislik={760} boyut={32} />
      <CubukGrafik t={t} bas={K(1, "unsalted")} x={1120} y={470} w={700} h={350} maks={135} cubuklar={[
        { etiket: "UNSALTED", deger: 2, metin: "2 mg", bas: K(1, "2 milligrams") - 0.1, renk: RENK.yesil },
        { etiket: "SALTED", deger: 120, metin: "120 mg", bas: K(2, "salted") , renk: RENK.mercan },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S48;

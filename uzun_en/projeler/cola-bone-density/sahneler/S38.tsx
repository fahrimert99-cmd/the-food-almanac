// Sahne 38 — 2021 derlemesi: yetişkinlerde yüksek alım, düşük kemik yoğunluğu ile ilişkili.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, AdimAkisi } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "earlier research")} capa={[330, 480]} konum={[330, 250]} metin="EARLIER RESEARCH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "sugary drinks")} capa={[830, 420]} konum={[760, 130]} metin="SUGARY DRINKS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "review") - 0.1} satirlar={b.satirlar} x={1560} y={220} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "pooled")} metin={b.not!} x={1560} y={300} hiza="orta" genislik={640} />
      <AdimAkisi t={t} x={1560} y={490} boyut={24} numarali={false} adimlar={[
        { bas: K(1, "higher intake"), metin: "HIGHER INTAKE", renk: RENK.mercan },
        { bas: K(1, "lower bone"), metin: "LOWER DENSITY", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(1, "adults")} metin="in adults" x={1560} y={560} hiza="orta" genislik={500} />
      <Not t={t} bas={K(1, "especially")} metin="especially carbonated drinks" x={1560} y={660} hiza="orta" genislik={640} agirlik={800} boyut={36} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S38;

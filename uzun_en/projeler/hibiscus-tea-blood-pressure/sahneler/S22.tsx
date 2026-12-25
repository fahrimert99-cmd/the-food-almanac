// Sahne 22 — uyarı: küçük çalışmanın küçük bir dilimi; dilimde plasebo sonucu özetlenmemiş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, Ikon, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [110, 40, 1810], [150, 60, 1770])}>
        <Etiket t={t} bas={K(1, "small slice")} capa={[980, 450]} konum={[900, 130]} metin="A SMALL SLICE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "USDA")} metin="USDA summary" />
      <Ikon t={t} bas={0.2} ad="uyari" x={1650} y={160} boyut={100} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "Treat")} satirlar={["TREAT", "WITH CARE"]} x={1650} y={290} boyut={100} hiza="orta" />
      <Liste t={t} x={1520} y={490} boyut={27} aralik={80} genislik={390} isaret="nokta" ogeler={[
        { bas: K(1, "small slice"), metin: "Small slice", renk: RENK.altin },
        { bas: K(1, "small study"), metin: "Already small study", renk: RENK.altin },
      ]} />
      <Liste t={t} x={1520} y={650} boyut={27} genislik={390} isaret="carpi" ogeler={[
        { bas: K(1, "report"), metin: "Placebo: not reported", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S22;

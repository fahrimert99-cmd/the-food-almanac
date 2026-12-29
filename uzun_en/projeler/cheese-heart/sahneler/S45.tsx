// Sahne 45 — süzme peynir: protein yüksek, sodyum da yüksek.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "sodium")} capa={[850, 775]} konum={[1100, 900]} metin="SODIUM" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={200} boyut={100} hiza="sag" />
      <Not t={t} bas={K(0, "low in saturated")} metin="Low in saturated fat" x={1860} y={390} boyut={40} hiza="sag" agirlik={800} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "28")} vurgu="28 g" not="protein per cup (1% kind)" x={1420} y={500} genislik={400} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "900") - 0.05} vurgu="≈900 mg" not="sodium per cup" x={1650} y={720} genislik={380} boyut={90} renk={RENK.mercan} />
    </>
  );
};

export default S45;

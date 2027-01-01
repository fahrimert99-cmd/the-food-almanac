// Sahne 31 — önce yiyecek: yoğurt + süt ≈ 25 g.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFood = K(1, "Food also");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 70, 1740])}>
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(0, "Greek yogurt")} metin="GREEK YOGURT" capa={[420, 850]} konum={[230, 940 - 30]} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(0, "glass of milk")} metin="MILK" capa={[850, 300]} konum={[960, 120]} />
      </Kamera>
      <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(0)} 56%, ${kagit(0.96)} 67%)` }} />
      <Baslik t={t} bas={0.3} metin="FOOD FIRST" x={1510} y={200} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "about 25")} vurgu="≈25 g" not="yogurt plus a cup of milk" x={1510} y={310} genislik={560} boyut={150} />
      <Liste t={t} x={1290} y={580} boyut={36} isaret="onay" genislik={560}
        ogeler={[{ bas: K(0, "without any powder"), metin: "No powder needed" }]} />
      <Liste t={t} x={1290} y={700} aralik={100} boyut={36} isaret="onay" genislik={560} ogeler={[
        { bas: tFood, metin: "Other nutrients too" },
        { bas: K(1, "calcium"), metin: "Calcium in dairy" },
      ]} />
    </>
  );
};

export default S31;

// Sahne 25 — probiyotik yoğurt: dokuz küçük deneme, net iyileşme yok.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = K(1, "no clear") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "live strains")} bitis={tSon} capa={[760, 270]} konum={[310, 580]} metin="ADDED LIVE STRAINS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "probiotic")} bitis={c[1].bas - 0.1} satirlar={["PROBIOTIC", "YOGURT?"]} x={70} y={250} boyut={90} />
      <VurguRozet t={t} bas={K(1, "nine")} vurgu="9" not="small trials" x={1710} y={180} genislik={320} boyut={120} />
      <VurguRozet t={t} bas={K(1, "472")} vurgu="472" not="people with diabetes or obesity" x={1710} y={440} genislik={320} boyut={110} renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={tSon + 0.1} satirlar={["NO CLEAR", "IMPROVEMENT"]} x={60} y={260} boyut={70} renkler={[RENK.mercan, RENK.mercan]} />
      <Liste t={t} x={60} y={420} boyut={28} aralik={70} isaret="carpi" genislik={460} ogeler={[
        { bas: K(1, "A1C"), metin: "A1C", renk: RENK.mercan },
        { bas: K(1, "fasting"), metin: "FASTING BLOOD SUGAR", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S25;

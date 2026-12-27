// Sahne 50 — yemek tablonun yalnızca bir parçası: 65+ ve düşme riski olanlara egzersiz (USPSTF).
import React from "react";
import { Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "exercise"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(0, "Food")} bitis={K(1, "exercise") - 0.2} capa={[1010, 350]} konum={[880, 190]} metin="FOOD: ONE PART" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "physical therapy")} capa={[1000, 820]} konum={[1180, 620]} metin="PHYSICAL THERAPY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "group classes")} capa={[390, 890]} konum={[240, 560]} metin="GROUP CLASSES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.3} metin="KEEP" x={1600} y={190} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={0.45} metin="MOVING" x={1600} y={335} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "65")} vurgu="65+" not="ADULTS LIVING AT HOME" x={1600} y={440} genislik={420} />
      <Liste t={t} x={1390} y={670} boyut={34} genislik={500} isaret="nokta" ogeler={[
        { bas: K(1, "higher risk"), metin: "HIGHER FALL RISK", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1350, width: 500, top: 760, textAlign: "center", transform: `scale(${sc})`, opacity: al,
        background: RENK.koyuYesil, color: "#fff", borderRadius: 24, padding: "16px 0", fontFamily: INTER, fontWeight: 800, fontSize: 40 }}>
        EXERCISE
      </div>
      <KaynakEtiketi t={t} bas={K(1, "United States")} metin="US Preventive Services Task Force" />
    </>
  );
};

export default S50;

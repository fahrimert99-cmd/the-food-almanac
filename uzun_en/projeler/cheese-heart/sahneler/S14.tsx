import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 14: dev peynir kulesi + 5 oz; sonda çalışmaların sınırları.
const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[3].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [40, 50, 1790])}>
        <Etiket t={t} bas={K(2, "far more")} bitis={cikis} capa={[780, 735]} konum={[880, 500]} metin="ONE SANDWICH" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} bitis={c[1].bas - 0.1} metin="THE CATCH" x={1400} y={450} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "typical difference")} bitis={cikis} metin="BIG AMOUNTS" x={1420} y={250} boyut={108} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "five ounces")} bitis={cikis} vurgu="≈ 5 OZ" not="difference in cheese per day" x={1420} y={350} genislik={500} boyut={130} />
      <Not t={t} bas={K(2, "far more")} bitis={cikis} metin="far more than most sandwiches hold" x={1420} y={650} hiza="orta" genislik={700} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={c[3].bas} metin="ALSO NOTE" x={1080} y={280} boyut={92} renk={RENK.lacivert} />
      <Liste t={t} x={1080} y={380} aralik={110} boyut={42} isaret="nokta" ogeler={[
        { bas: K(3, "healthy adults"), metin: "Healthy adults", renk: RENK.altin },
        { bas: K(3, "fairly short"), metin: "Fairly short studies", renk: RENK.altin },
        { bas: K(3, "measuring cholesterol"), metin: "Measured cholesterol", renk: RENK.altin },
        { bas: K(3, "rather than"), metin: "Not heart attacks", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S14;

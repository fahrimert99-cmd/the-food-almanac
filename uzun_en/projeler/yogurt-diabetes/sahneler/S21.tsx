// Sahne 21 — karıştırıcı etkenler. Alttaki sahte yazı kamera penceresinin dışında (alt sınır < 1020).
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKar = K(2, "confounding");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1800], [60, 20, 1720])}>
        <Etiket t={t} bas={K(0, "eat yogurt")} capa={[1265, 610]} konum={[1090, 250]} metin="YOGURT EATERS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "differ")} metin="OTHER DIFFERENCES" x={1650} y={230} boyut={54} renk={RENK.lacivert} hiza="orta" />
      <Liste t={t} x={1480} y={320} aralik={96} boyut={36} genislik={420} isaret="nokta" ogeler={[
        { bas: K(1, "weigh less"), metin: "WEIGH LESS" },
        { bas: K(1, "move more"), metin: "MOVE MORE" },
        { bas: K(1, "smoke less"), metin: "SMOKE LESS" },
        { bas: K(1, "more fruit"), metin: "MORE FRUIT" },
      ]} />
      <VurguRozet t={t} bas={tKar} vurgu="CONFOUNDING" not="the main weakness here" x={1660} y={740} genislik={440} boyut={68} renk={RENK.mercan} />
    </>
  );
};

export default S21;

// Sahne 25 — balık ya da rafine karbonhidratla değişim
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const son = s.cumleler[1].bas - 0.1;
  const a = sol(t, son);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1790])}>
        <Etiket t={t} bas={K(0, "fish")} capa={[800, 940 - 220]} konum={[1020, 900]} metin="FISH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "white bread")} capa={[790, 420]} konum={[1020, 210]} metin="WHITE BREAD" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={800} />
      <BaslikBlok t={t} bas={0.2} satirlar={b.satirlar} x={1860} y={200} boyut={92} hiza="sag" />
      {a > 0 && (
        <div style={{ opacity: a }}>
          <AdimAkisi t={t} x={1510} y={470} boyut={28} numarali={false} adimlar={[
            { bas: K(0, "red meat"), metin: "RED MEAT", renk: RENK.mercan }, { bas: K(0, "fish"), metin: "FISH", renk: RENK.altin }]} />
          <AdimAkisi t={t} x={1510} y={570} boyut={28} numarali={false} adimlar={[
            { bas: K(0, "refined") - 0.1, metin: "RED MEAT", renk: RENK.mercan }, { bas: K(0, "refined"), metin: "REFINED CARBS", renk: RENK.altin }]} />
        </div>
      )}
      <VurguRozet t={t} bas={K(0, "did not")} bitis={son} vurgu="NOT THE SAME" not="cholesterol advantage" x={1520} y={660} genislik={500} boyut={72} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "plate")} vurgu="THE SWAP" not="what goes on the plate instead counts" x={1520} y={500} genislik={500} boyut={88} renk={RENK.yesil} />
    </>
  );
};
export default S25;

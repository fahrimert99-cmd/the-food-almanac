// Sahne 47.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, ANTON, pop, Baslik, Not, AdimAkisi } from "../kutuphane";

// adım numarası rozeti
const Adim: React.FC<{ t: number; n: number; x: number; y: number }> = ({ t, n, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 96, height: 96, borderRadius: "50%", background: RENK.altin, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, transform: `scale(${sc})`,
      opacity: al, border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n}</div>
  );
};

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGas = K(2, "gassy");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 40, 1880], [40, 80, 1780])}>
        <Etiket t={t} bas={K(3, "small handful")} capa={[910, 760]} konum={[900, 965 - 60]} metin="A SMALL HANDFUL" renk={RENK.yesil} />
      </Kamera>
      <Adim t={t} n={2} x={1230} y={180} />
      <Baslik t={t} bas={K(1, "Add")} metin="START" x={1230} y={360} boyut={120} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "slowly")} metin="SMALL" x={1230} y={500} boyut={120} renk={RENK.koyuYesil} />
      <Not t={t} bas={tGas} bitis={K(3, "build up") - 0.2} metin="Too fast: gas and bloating" x={1234} y={600} boyut={38} renk={RENK.mercan} agirlik={800} />
      <Not t={t} bas={K(3, "spoonful")} metin="or a spoonful of seeds" x={1234} y={600 + 66} boyut={34} />
      <AdimAkisi t={t} x={1500} y={800} boyut={28} numarali={false} adimlar={[
        { bas: K(3, "build up"), metin: "BUILD UP", renk: RENK.yesil },
        { bas: K(3, "several weeks"), metin: "OVER WEEKS", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S47;

// Sahne 15 — süzgeçler: üç sebze, sonra süz / durula / ölç adımları.
import React from "react";
import { AdimAkisi, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "corn")} capa={[340, 600]} konum={[340, 420]} metin="CORN" />
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "peas")} capa={[935, 565]} konum={[880, 400]} metin="PEAS" />
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "green beans")} capa={[1500, 620]} konum={[1420, 450]} metin="GREEN BEANS" />
        <Etiket renk={RENK.yesil} t={t} bas={K(1, "lukewarm water")} capa={[1520, 380]} konum={[1150, 320]} metin="LUKEWARM WATER" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <AdimAkisi t={t} x={640} y={185} boyut={32} adimlar={[
        { bas: K(1, "drained"), metin: "DRAIN", renk: RENK.yesil },
        { bas: K(1, "rinsed"), metin: "RINSE", renk: RENK.koyuYesil },
        { bas: K(2, "Sodium was measured"), metin: "MEASURE SODIUM", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S15;

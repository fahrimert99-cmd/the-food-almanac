// Sahne 4 — kanal tanıtımı ve açık fıstık.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sm, am] = pop(t, K(0, "The Food"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "inside")} capa={[890, 500]} konum={[1610, 330]} metin="KERNEL" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(1, "pistachio")} capa={[1230, 520]} konum={[1640, 560]} metin="SHELL" renk={RENK.altin} boyut={34} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 70, transform: `translate(-50%, 0) scale(${sm})`, opacity: am * sol(t, K(1, "Let's")) }}>
        <Hap metin={MARKA.filigran} renk={RENK.altin} boyut={36} />
      </div>
      <Baslik t={t} bas={K(1, "what is")} metin="WHAT'S" x={90} y={400} boyut={132} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "inside")} metin="INSIDE?" x={90} y={552} boyut={132} renk={RENK.koyuYesil} />
    </>
  );
};

export default S04;
// marka hapı gösterildiği için filigran gizli
export const ayar = { filigran: false };

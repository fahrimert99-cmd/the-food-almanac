// Sahne 31 — taramalar ve iltihap göstergeleri farksız; kıkırdağın yeniden büyüdüğü gösterilmedi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "space inside")} capa={[560, 535]} konum={[1030, 560]} metin="JOINT SPACE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Nothing")} satirlar={b.satirlar} x={1400} y={220} boyut={128} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Liste t={t} x={1000} y={640} boyut={38} aralik={100} isaret="nokta" genislik={860} ogeler={[
        { bas: K(0, "no difference"), metin: "Scans: no difference in joint space", renk: RENK.altin },
        { bas: K(0, "markers of inflammation"), metin: "Inflammation markers: no difference", renk: RENK.altin },
        { bas: K(1, "cartilage"), metin: "Cartilage regrowth: not shown", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;

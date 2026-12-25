// Sahne 8 — kolajen halatı boncuklara (amino asitlere) ayrılır.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, x: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[250, 525]} konum={[300, 270]} metin="COLLAGEN" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "building blocks")} capa={[980, 630]} konum={[760, 870]} metin="BUILDING BLOCKS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "amino acids")} capa={[998, 295]} konum={[840, 140]} metin="AMINO ACIDS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "taken apart")} satirlar={s.meta.baslik!.satirlar} x={1330} y={260} boyut={130} />
      {hap(K(1, "raw material"), 1330, 560, "RAW MATERIAL", RENK.altin)}
      {hap(K(1, "chicken"), 1330, 670, "LIKE CHICKEN", RENK.mercan)}
      {hap(K(1, "beans"), 1330, 780, "LIKE BEANS", RENK.yesil)}
    </>
  );
};

export default S08;

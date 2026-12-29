// Sahne 15 — az miktarda: bedelin bir kısmı, faydanın azı. 60+ için özel araştırma az.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMod = K(0, "modest"), tAlt = K(1, "people over sixty"), tAkil = K(1, "keep that");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "price") - 0.1} capa={[605, 520]} konum={[280, 330]} metin="PART OF THE PRICE" renk={RENK.mercan} boyut={28} />
        <Etiket t={t} bas={K(0, "benefit") - 0.1} capa={[1350, 480]} konum={[1640, 330]} metin="NOT MUCH BENEFIT" renk={RENK.yesil} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={tMod - 0.1} satirlar={["MODEST", "AMOUNTS"]} x={60} y={130} boyut={84} />
      <div style={{ position: "absolute", left: 1550, top: 760, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tAlt - 0.1, 0.4)) }}>
        <Hap metin="MOST RESEARCH: NOT 60+ SPECIFIC" renk={RENK.lacivert} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 1550, top: 850, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tAkil - 0.1, 0.4)) }}>
        <Hap metin="KEEP THAT IN MIND" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S15;

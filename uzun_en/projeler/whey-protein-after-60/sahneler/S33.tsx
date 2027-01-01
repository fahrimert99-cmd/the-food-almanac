// Sahne 33 — bir günü topla: açık kahvaltıda olabilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        <Etiket t={t} bas={K(1, "toast")} capa={[560, 530]} konum={[640, 130]} metin="TOAST" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "coffee")} capa={[960, 250]} konum={[1200, 130]} metin="COFFEE" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "egg")} capa={[345, 310]} konum={[200, 140]} metin="AN EGG" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={640} opak={0.85} />
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1860} y={230} boyut={88} hiza="sag" />
      <Not t={t} bas={K(0, "one ordinary day")} metin="Add up one ordinary day" x={1860} y={400} hiza="sag" genislik={520} boyut={32} />
      <Not t={t} bas={K(1, "the gap")} metin="Maybe the gap is here" x={1860} y={480} hiza="sag" genislik={520} boyut={34}
        renk={RENK.mercan} agirlik={800} />
      <Not t={t} bas={K(1, "yogurt")} metin="or yogurt" x={1860} y={580} hiza="sag" genislik={420} boyut={40} renk={RENK.koyuYesil} agirlik={800} />
      <Not t={t} bas={K(1, "before any supplement")} metin="Food first, before supplements" x={1860} y={660} hiza="sag" genislik={640} boyut={32} />
    </>
  );
};

export default S33;

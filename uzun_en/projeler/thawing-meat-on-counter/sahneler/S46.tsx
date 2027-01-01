// Sahne 46
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const yontem = [
    { bas: K(0, "cold water"), metin: "COLD WATER", x: 1390 },
    { bas: K(0, "microwave"), metin: "MICROWAVE", x: 1710 },
  ];
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "cook it")} capa={[340, 800]} konum={[190, 560]} metin="COOK FIRST" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "then freeze")} capa={[420, 430]} konum={[900, 130]} metin="THEN FREEZE" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      {yontem.map((y) => {
        const [sc, al] = pop(t, y.bas, 0.5);
        return (
          <div key={y.metin} style={{ position: "absolute", left: y.x, top: 180, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={y.metin} renk={RENK.altin} boyut={28} />
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(0, "cook it")} satirlar={b.satirlar} x={1550} y={330} boyut={100} hiza="orta" renkler={[RENK.lacivert, RENK.mercan]} />
      <AdimAkisi t={t} x={1550} y={620} boyut={34} adimlar={[
        { bas: K(0, "cook it"), metin: "COOK", renk: RENK.mercan },
        { bas: K(0, "then freeze"), metin: "FREEZE", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(1, "the catch")} metin="The catch with quick methods" x={1550} y={740} hiza="orta" boyut={36} agirlik={800} genislik={640} />
    </>
  );
};

export default S46;

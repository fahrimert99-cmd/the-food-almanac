// Sahne 46 — patates çeyreği ekmek, pirinç ve meyveyi de kapsar.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "If you"), b2 = K(2, "That is not"), b3 = K(3, "It is");
  const [sc, al] = pop(t, K(0, "quarter"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "potato")} bitis={b2 - 0.2} capa={[760, 560]} konum={[420, 830]} metin="POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "dinner roll")} bitis={b2 - 0.2} capa={[1180, 620]} konum={[1540, 830]} metin="DINNER ROLL" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 170, width: 420, textAlign: "center", opacity: al * sol(t, b1 - 0.2), transform: `scale(${sc})` }}>
        <div style={{ fontFamily: ANTON, fontSize: 150, lineHeight: 1.1, color: RENK.altin }}>¼</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>ALSO COVERS</div>
      </div>
      <Liste t={t} isaret="nokta" x={100} y={450} aralik={96} boyut={38} genislik={380} ogeler={[
        { bas: K(0, "bread"), metin: "Bread", bitis: b1 - 0.2 },
        { bas: K(0, "rice"), metin: "Rice", bitis: b1 - 0.2 },
        { bas: K(0, "dessert fruit"), metin: "Dessert fruit", bitis: b1 - 0.2 },
      ]} />
      <VurguRozet t={t} bas={K(1, "shrink")} bitis={b2 - 0.2} vurgu="SHRINK" not="both portions" x={250} y={300} boyut={90} genislik={380} />
      <BaslikBlok t={t} bas={b2} bitis={b3 - 0.2} satirlar={["NOT A RULE", "AGAINST", "POTATOES"]} x={50} y={320} boyut={84} />
      <BaslikBlok t={t} bas={K(3, "total")} satirlar={["KEEP THE", "TOTAL", "IN VIEW"]} x={50} y={320} boyut={92} />
      <Not t={t} bas={K(3, "without")} metin="without weighing anything" x={56} y={640} boyut={32} genislik={320} />
    </>
  );
};

export default S46;

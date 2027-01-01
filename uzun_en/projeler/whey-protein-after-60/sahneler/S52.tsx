// Sahne 52 — adım 4: proteini öğünlere yay; iştah bozuluyorsa shake'i kaydır ya da atla.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYay = K(0, "across your meals"), tAksam = K(0, "saved for dinner"), tShake = K(1, "shake");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Parcaciklar t={t} bas={tYay} kaynak={[960, 340]} hedef={[390, 540]} tohum="a" adet={12} kavis={-40} />
        <Parcaciklar t={t} bas={tYay + 0.2} kaynak={[960, 340]} hedef={[950, 540]} tohum="b" adet={12} kavis={-40} />
        <Parcaciklar t={t} bas={tYay + 0.4} kaynak={[960, 340]} hedef={[1520, 540]} tohum="c" adet={12} kavis={-40} />
        <Etiket t={t} bas={tYay} capa={[390, 690]} konum={[390, 830]} metin="BREAKFAST" renk={RENK.yesil} />
        <Etiket t={t} bas={tYay + 0.25} capa={[950, 710]} konum={[950, 830]} metin="LUNCH" renk={RENK.yesil} />
        <Etiket t={t} bas={tAksam} capa={[1520, 700]} konum={[1520, 830]} metin="DINNER" renk={RENK.altin} />
        <Etiket t={t} bas={tShake} capa={[1215, 300]} konum={[1500, 300]} metin="SHAKE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "spread")} bitis={K(1, "And if") - 0.1} metin="SPREAD YOUR PROTEIN" x={960} y={190} boyut={100}
        renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "spoils")} metin="SPOILING REAL MEALS?" x={960} y={175} boyut={88} renk={RENK.lacivert} hiza="orta" />
      {[{ ifade: "move it", metin: "MOVE IT", renk: RENK.altin, x: 820 }, { ifade: "skip it", metin: "OR SKIP IT", renk: RENK.mercan, x: 1100 }].map((o) => {
        const [sc, al] = pop(t, K(1, o.ifade), 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: o.x, top: 920, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={o.metin} renk={o.renk} boyut={34} />
          </div>
        );
      })}
    </>
  );
};

export default S52;

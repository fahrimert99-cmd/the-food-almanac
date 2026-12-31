// Sahne 8 — enzim engellenince: tuz ve su tutulur, potasyum idrara kaçar.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const CX = 1500;

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAlt = K(1, "so your kidneys");
  const adim = (bas: number, metin: string, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: CX, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, tAlt) }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <Etiket t={t} bas={K(0, "Glycyrrhizin")} capa={[860, 880]} konum={[1210, 890]} metin="GLYCYRRHIZIN" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "gatekeeper")} bitis={tAlt} capa={[840, 480]} konum={[760, 90]} metin="GATEKEEPER" renk={RENK.koyuYesil} />
        {/* tuz ve su böbreğe geri döner; potasyum aşağı akıp gider */}
        <Parcaciklar t={t} bas={K(1, "salt")} kaynak={[900, 220]} hedef={[420, 520]} adet={30} kavis={-120} renk="#6FA8C9" boyut={9} tohum="tuz" />
        <Parcaciklar t={t} bas={K(1, "potassium")} kaynak={[470, 700]} hedef={[260, 960]} adet={24} kavis={60} renk={RENK.altinAcik} boyut={9} tohum="k" />
      </Kamera>
      {adim(K(0, "way"), "ENZYME BLOCKED", 330, RENK.mercan)}
      {adim(K(1, "Cortisol"), "CORTISOL", 470, RENK.lacivert)}
      {adim(K(1, "much like"), "ACTS LIKE ALDOSTERONE", 590, RENK.mercan)}
      <Baslik t={t} bas={K(1, "salt")} metin={b.satirlar[0]} x={CX} y={300} boyut={118} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "water")} metin="and water, too" x={CX} y={385} boyut={38} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(1, "potassium")} metin={b.satirlar[1]} x={CX} y={590} boyut={104} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "urine")} metin="out in the urine" x={CX} y={675} boyut={38} hiza="orta" agirlik={800} />
    </>
  );
};

export default S08;

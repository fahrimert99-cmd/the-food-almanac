// Sahne 37 — Poşet önemli: sızıntı, bakteri, yumuşayan et, ikinci poşet.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDelik = K(2, "store wrap");
  const [sc, al] = pop(t, tDelik, 0.5);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 24, 1840])}>
        <Parcaciklar t={t} bas={K(1, "bacteria")} kaynak={[420, 520]} hedef={[760, 480]} adet={18} aralik={0.12} omur={1.6}
          yayilma={160} kavis={-140} renk={RENK.mercan} boyut={7} tohum="s37" hedefYayilma={140} />
        <Etiket t={t} bas={K(1, "leak")} bitis={tDelik - 0.2} capa={[820, 350]} konum={[470, 120]} metin="A LEAK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "bacteria")} bitis={tDelik - 0.2} capa={[470, 520]} konum={[240, 890]} metin="BACTERIA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "turn mushy")} bitis={tDelik - 0.2} capa={[710, 520]} konum={[800, 920]} metin="WATERLOGGED, MUSHY" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "second sealed")} capa={[1380, 660]} konum={[1500, 300]} metin="SECOND SEALED BAG" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "bag") - 0.2} bitis={tDelik - 0.4} satirlar={["THE BAG", "MATTERS"]} x={1510} y={150} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 1500, top: 140, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="HOLES IN THE STORE WRAP?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S37;

// Sahne 7 — kapta ne var: protein, kalsiyum, yağ, şeker; miktarlar değişir.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cikis = K(1, "From cup") - 0.1;
  const [sc, al] = pop(t, K(1, "label"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "protein")} bitis={cikis} capa={[760, 450]} konum={[330, 220]} metin="PROTEIN" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "calcium")} bitis={cikis} capa={[960, 400]} konum={[960, 150]} metin="CALCIUM" renk={RENK.lacivert} boyut={34} />
        <Etiket t={t} bas={K(0, "fat")} bitis={cikis} capa={[1180, 450]} konum={[1580, 260]} metin="SOME FAT" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "sugar")} bitis={cikis} capa={[960, 840]} konum={[1530, 890]} metin="SUGAR" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(1, "From cup")} metin="CUP TO CUP," x={620} y={145} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "differ")} metin="AMOUNTS DIFFER" x={1310} y={145} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1600, top: 340, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="CHECK THE LABEL" renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S07;

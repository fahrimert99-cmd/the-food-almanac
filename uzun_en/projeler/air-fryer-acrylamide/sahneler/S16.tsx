// Sahne 16 — gözlemsel çalışma, air fryer denenmedi, daha az yağ makul bir adım.
import React from "react";
import { Etiket, Hap, Kamera, Not, Baslik, RENK, SP, kameraYolu, kagit, kelimeZamani, pop, sol } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(0, "observational"), 0.5);
  const [sf, af] = pop(t, K(2, "less added fat"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1830])}>
        {/* cihazdaki sahte işaret metal tonlu yamayla örtülür */}
        <div style={{ position: "absolute", left: 1362, top: 250, width: 66, height: 52,
          background: "radial-gradient(ellipse closest-side, #d8d8d5 65%, rgba(216,216,213,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "air fryers")} capa={[1220, 190]} konum={[1690, 130]} metin="NOT TESTED" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 80, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al * sol(t, c[2].bas - 0.2) }}>
        <Hap metin="OBSERVATIONAL STUDIES" renk={RENK.altin} boyut={30} />
      </div>
      <Baslik t={t} bas={K(0, "cannot prove")} bitis={c[2].bas - 0.2} metin="NOT PROOF" x={60} y={220} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "frying caused")} bitis={c[2].bas - 0.2} metin="OF CAUSE" x={60} y={322} boyut={92} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "Still")} metin="A REASONABLE" x={60} y={200} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "reasonable step")} metin="STEP" x={60} y={292} boyut={80} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "many people")} metin="for many people" x={62} y={348} boyut={34} />
      <div style={{ position: "absolute", left: 60, top: 430, transform: `scale(${sf})`, transformOrigin: "0% 50%", opacity: af }}>
        <Hap metin="LESS ADDED FAT" renk={RENK.yesil} boyut={30} />
      </div>
    </>
  );
};

export default S16;

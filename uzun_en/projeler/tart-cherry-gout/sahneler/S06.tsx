// Sahne 6 — ürik asit kristalleri eklemde.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Parcaciklar, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAgri = K(1, "heat"), tBak = K(2, "look red");
  // eklemde sakin bir ısı parlaması
  const isi = eout(ilerle(t, K(1, "reacts"), 0.8)) * (0.75 + 0.25 * Math.sin(t * 3));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        {/* sağdaki dikey çizgi kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 1180, top: 0, width: 740, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 40px, ${kagit(1)} 100%)` }} />
        <div style={{ position: "absolute", left: 370, top: 230, width: 560, height: 500, opacity: isi, mixBlendMode: "multiply",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(214,80,58,0.55) 0%, rgba(214,80,58,0) 100%)" }} />
        <Parcaciklar t={t} bas={K(0, "uric acid")} kaynak={[1100, 850]} hedef={[640, 500]} adet={30} aralik={0.11} yayilma={160}
          hedefYayilma={150} kavis={-60} renk={RENK.altin} tohum="urik" />
        <Etiket t={t} bas={K(0, "crystals")} capa={[570, 420]} konum={[220, 250]} metin="CRYSTALS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "joint")} capa={[660, 600]} konum={[400, 860]} metin="JOINT" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "uric acid")} satirlar={s.meta.baslik!.satirlar} x={1520} y={230} boyut={108} hiza="orta" />
      <div style={{ opacity: sol(t, tBak - 0.3) }}>
        <Liste t={t} x={1340} y={490} boyut={48} aralik={110} isaret="nokta" genislik={460}
          ogeler={[{ bas: tAgri, metin: "HEAT", renk: RENK.mercan }, { bas: K(1, "swelling"), metin: "SWELLING", renk: RENK.mercan },
            { bas: K(1, "pain"), metin: "PAIN", renk: RENK.mercan }]} />
      </div>
      <Liste t={t} x={1340} y={490} boyut={48} aralik={110} isaret="nokta" genislik={460}
        ogeler={[{ bas: K(2, "red"), metin: "RED", renk: RENK.mercan }, { bas: K(2, "warm"), metin: "WARM", renk: RENK.altin },
          { bas: K(2, "tender"), metin: "VERY TENDER", renk: RENK.lacivert }]} />
    </>
  );
};

export default S06;

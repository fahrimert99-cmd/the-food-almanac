// Sahne 41 — "spread" aynı yasal gıda değil; içindekiler listesini oku.
import React from "react";
import { Etiket, Hap, Kamera, Baslik, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani, ilerle, eout, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSpread = K(0, "spread"), tDef = K(0, "not the same"), tOku = K(1, "ingredient list");
  const tAgir = K(2, "by weight"), tOnce = K(2, "peanuts should come first"), tKisa = K(2, "shorter list");
  const pPanel = eout(ilerle(t, c[2].bas - 0.3, 0.6));
  const solEt = sol(t, c[2].bas - 0.3);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={tSpread} capa={[1260, 560]} konum={[1710, 420]} metin="“SPREAD”" renk={RENK.mercan} bitis={c[2].bas - 0.3} />
        <Etiket t={t} bas={tDef} capa={[640, 520]} konum={[230, 380]} metin="PEANUT BUTTER" renk={RENK.yesil} />
      </Kamera>
      <div style={{ opacity: solEt }}>
        <Baslik t={t} bas={tDef} metin="NOT THE SAME FOOD" x={960} y={115} boyut={84} renk={RENK.lacivert} hiza="orta" />
        <div style={{ position: "absolute", left: 960, top: 868, transform: "translateX(-50%)", opacity: eout(ilerle(t, tOku, 0.5)) }}>
          <Hap metin="READ THE INGREDIENT LIST" renk={RENK.altin} boyut={32} />
        </div>
      </div>
      <Panel a={pPanel} genislik={960} opak={0.97} />
      <Baslik t={t} bas={c[2].bas} metin="INGREDIENT LIST" x={1200} y={270} boyut={92} renk={RENK.koyuYesil} />
      <Liste t={t} x={1200} y={400} aralik={130} boyut={40} isaret="onay" genislik={680} ogeler={[
        { bas: tAgir, metin: "Listed by weight" },
        { bas: tOnce, metin: "Peanuts come first" },
        { bas: tKisa, metin: "Shorter is easier to judge" },
      ]} />
    </>
  );
};

export default S41;

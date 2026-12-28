// Sahne 2 — kuru erik karşılaştırması
import React from "react";
import { Baslik, Etiket, INTER, Kamera, SP, RENK, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "less flattering"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 50, 1760])}>
        <Etiket t={t} bas={K(0, "prunes")} capa={[1230, 560]} konum={[1560, 370]} metin="PRUNES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "kiwi")} capa={[560, 400]} konum={[240, 330]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "against")} metin="VERSUS PRUNES" x={960} y={150} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 960, top: 892, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 40px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 40, letterSpacing: 2 }}>KIWI: LESS FLATTERING</div>
    </>
  );
};

export default S02;

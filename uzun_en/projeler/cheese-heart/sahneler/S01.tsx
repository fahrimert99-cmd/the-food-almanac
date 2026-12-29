// Sahne 1: sert peynir ile tereyağı; havuzlanmış denemelerde LDL farkı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tButter = K(1, "butter");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1780])}>
        {/* çizimdeki beyaz kalıbı tereyağı sarısına boya */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, mixBlendMode: "multiply" }}>
          <polygon fill="#FFE68A" points="747,422 800,408 890,436 997,474 1004,488 1001,604 984,619 862,670 838,668 704,606 704,532 670,514 668,470 694,455 747,437" />
        </svg>
        <Etiket t={t} bas={K(0, "cheese")} capa={[450, 430]} konum={[300, 240]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={tButter} capa={[900, 500]} konum={[900, 290]} metin="BUTTER" renk={RENK.lacivert} />
      </Kamera>
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "Pooled trials")} />
      <BaslikBlok t={t} bas={K(0, "surprise")} satirlar={m.baslik!.satirlar} x={1500} y={230} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "six and a half")} vurgu={m.baslik!.vurgu!} x={1500} y={480} genislik={520} boyut={150} not="LDL, pooled trials" />
      <div style={{ position: "absolute", left: 1220, width: 560, top: 760, textAlign: "center", fontFamily: "Inter", fontWeight: 800,
        fontSize: 32, color: RENK.koyuYesil, opacity: eout(ilerle(t, K(1, "hard cheese"), 0.5)) }}>lower on hard cheese than on butter</div>
    </>
  );
};

export default S01;

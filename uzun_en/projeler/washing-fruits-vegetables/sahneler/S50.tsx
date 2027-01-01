// Sahne 50 — adım 1: eller, lavabo, bıçak, tahta; çiğ etten ayrı tut; sıcak sabunlu su.
import React from "react";
import {
  Etiket, INTER, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        {/* bıçaktaki ve soğan dilimindeki sahte yazıyı örten yamalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="celik50" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0" stopColor="#d9d9d6" /><stop offset="1" stopColor="#b4b5b3" />
            </linearGradient>
            <filter id="yumusak50"><feGaussianBlur stdDeviation="3" /></filter>
          </defs>
          <polygon points="848,565 892,535 975,496 1078,462 1138,509 1000,568 862,624" fill="url(#celik50)" filter="url(#yumusak50)" />
          <ellipse cx={1179} cy={697} rx={40} ry={17} transform="rotate(-14 1179 697)" fill="#e9dfbd" />
        </svg>
        <Etiket t={t} bas={K(1, "knife")} renk={RENK.lacivert} capa={[1290, 420]} konum={[1300, 130]} metin="KNIFE" bitis={K(2, "raw meat") - 0.3} />
        <Etiket t={t} bas={K(1, "cutting board")} renk={RENK.lacivert} capa={[360, 690]} konum={[270, 840]} metin="CUTTING BOARD" bitis={K(3, "wash boards") - 0.2} />
      </Kamera>
      <KaynakEtiketi t={t} metin="STEP 1" />
      <Liste t={t} x={70} y={130} boyut={34} aralik={70} genislik={520} isaret="onay" ogeler={[
        { bas: K(1, "your hands"), metin: "HANDS", bitis: K(2, "keep") - 0.2 },
        { bas: K(1, "sink area"), metin: "SINK AREA", bitis: K(2, "keep") - 0.2 },
      ]} />
      <VurguRozet t={t} bas={K(2, "raw meat")} vurgu="KEEP APART" not="from raw meat, poultry, seafood" x={330} y={112}
        boyut={64} genislik={500} renk={RENK.mercan} bitis={K(3, "wash boards") - 0.2} />
      <VurguRozet t={t} bas={K(3, "hot")} vurgu="HOT + SOAPY" not="boards and utensils, between tasks" x={340} y={130}
        boyut={64} genislik={520} renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;

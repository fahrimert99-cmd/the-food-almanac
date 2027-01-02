// Sahne 39 — her gün üstüne 1,5 ons badem: yaklaşık 250 fazla kalori.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "months"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(0, "one and a half")} capa={[540, 520]} konum={[340, 180]} metin="1½ OZ EVERY DAY" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "add")} satirlar={b.satirlar} x={1500} y={200} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "250")} vurgu={b.vurgu!} not={b.not} x={1500} y={440} genislik={500} boyut={150} />
      <div style={{ position: "absolute", left: 1500, top: 790, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="OVER MONTHS, IT CAN MATTER" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S39;

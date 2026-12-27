// Sahne 57 — warfarin: K vitamini sabit kalsın.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "tell"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(1, "blueberries")} capa={[1040, 690]} konum={[1080, 470]} metin="BLUEBERRIES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "warfarin") - 0.2} satirlar={["ON", "WARFARIN?"]} x={1840} y={220} boyut={104} hiza="sag" />
      <Not t={t} bas={K(0, "keep")} metin="Keep vitamin K steady" x={1840} y={410} hiza="sag" boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "14")} vurgu="≈ 14 µg" not="vitamin K in half a cup" x={1600} y={510} genislik={440} />
      <div style={{ position: "absolute", left: 1600, top: 800, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="TELL YOUR CARE TEAM" renk={RENK.mercan} boyut={32} />
      </div>
      <Not t={t} bas={K(1, "before")} metin="before a big daily change" x={1600} y={840} hiza="orta" genislik={520} boyut={32} />
    </>
  );
};

export default S57;

// Sahne 54 — tezgâhı atla: dışı ısınır, ortası donuk; küçük paketler en riskli.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "small packages"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1830])}>
        <Etiket t={t} bas={K(1, "surface")} capa={[900, 350]} konum={[970, 170]} metin="SURFACE WARMS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "middle")} capa={[760, 490]} konum={[300, 590]} metin="MIDDLE STILL FROZEN" renk="#4E7FA8" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Skip")} satirlar={["SKIP THE", "COUNTER"]} x={90} y={180} boyut={112} />
      <Ikon t={t} bas={K(0, "counter")} ad="carpi" x={160} y={420} boyut={120} zemin={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "danger zone")} vurgu="40–140°F" not="danger zone" x={1560} y={250} genislik={470} boyut={92} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 640, top: 850, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="SMALL PACKAGES: MOST LIKELY TO WARM THROUGH" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S54;

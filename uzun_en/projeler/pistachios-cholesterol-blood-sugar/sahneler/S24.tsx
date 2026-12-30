// Sahne 24 — gerçek ama mütevazı etki; LDL 160 ise tek başına yetmez.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, SP, VurguRozet, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [10, 10, 1900], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "effect")} capa={[300, 500]} konum={[300, 330]} metin="PISTACHIOS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "healthy range")} capa={[1625, 510]} konum={[1590, 330]} metin="HEALTHY RANGE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "real")} satirlar={["REAL,", "BUT MODEST"]} x={960} y={150} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "160") - 0.05} vurgu="LDL 160" not="if this is yours" x={620} y={700} genislik={420} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "change of this size")} metin="→" x={958} y={730} hiza="orta" boyut={90} genislik={120} />
      <VurguRozet t={t} bas={K(1, "not bring")} vurgu="NOT ENOUGH" not="on its own" x={1300} y={700} genislik={520} renk={RENK.mercan} />
    </>
  );
};

export default S24;

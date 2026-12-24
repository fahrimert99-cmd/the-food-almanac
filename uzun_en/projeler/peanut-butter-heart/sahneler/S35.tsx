// Sahne 35 — sandalyeden kalkma biraz hızlandı; yürüme hızı değişmedi.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "chair")} capa={[640, 535]} konum={[900, 200]} metin="CHAIR RISE × 5" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "about one")} vurgu="≈1 s" not="FASTER" x={1690} y={240} genislik={330} boyut={110} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "Walking speed")} vurgu="WALKING" not="SPEED · THE MAIN TEST" x={1690} y={500} genislik={360} boyut={70}
        renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "did not change")} vurgu="NO CHANGE" x={1690} y={700} genislik={360} boyut={60} renk={RENK.mercan} />
    </>
  );
};

export default S35;

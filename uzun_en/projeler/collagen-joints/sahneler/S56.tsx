// Sahne 56 — doktor tedavisinin yerine kolajen koyma; en fazla olası bir ek.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[900, 640]} konum={[380, 380]} metin="COLLAGEN" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "treatment")} capa={[600, 690]} konum={[360, 560]} metin="DOCTOR'S TREATMENT" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "swap")} bitis={K(1, "Think") - 0.1} vurgu="DON'T SWAP" not="keep recommended care" x={1680} y={240} boyut={62} renk={RENK.mercan} genislik={390} />
      <VurguRozet t={t} bas={K(1, "possible")} vurgu="EXTRA?" not="at most, a possible one" x={1680} y={300} boyut={84} genislik={390} />
    </>
  );
};

export default S56;

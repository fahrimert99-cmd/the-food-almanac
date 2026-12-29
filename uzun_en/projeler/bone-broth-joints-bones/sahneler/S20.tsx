// Sahne 20 — püf nokta: porsiyonda yaklaşık 52 g protein.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={K(0, "this broth")} capa={[640, 720]} konum={[260, 860]} metin="THIS BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "typical carton")} capa={[1330, 420]} konum={[1610, 200]} metin="TYPICAL CARTON" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} metin="THE CATCH" x={70} y={220} boyut={84} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "52")} vurgu="≈ 52 g" not="protein per serving" x={225} y={310} boyut={100} genislik={350} />
      <Baslik t={t} bas={K(1, "far more")} metin="FAR MORE" x={70} y={600} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "expected")} metin="THAN EXPECTED" x={70} y={690} boyut={54} renk={RENK.koyuYesil} />
    </>
  );
};

export default S20;

// Sahne 34 — çilek: haftada 2+ porsiyon vs 1'den az.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "Strawberries")} capa={[560, 720]} konum={[560, 915]} metin="STRAWBERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "similar pattern")} capa={[1370, 740]} konum={[1370, 915]} metin="BLUEBERRIES" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "two or more")} vurgu="2+ A WEEK" not="servings" x={780} y={80} boyut={76} renk={RENK.yesil} genislik={400} />
      <VurguRozet t={t} bas={K(0, "less than one")} vurgu="< 1 A WEEK" not="compared with" x={1340} y={90} boyut={76} renk={RENK.mercan} genislik={400} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S34;

// Sahne 1 — tek çatlak: laboratuvar tahmini.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(1, "2022");
  const tCatlak = K(1, "one crack");
  const tSayi = K(1, "9,100");
  const tParca = K(1, "plastic particles");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 40, 1740])}>
        <Etiket t={t} bas={K(0, "scratched")} capa={[520, 735]} konum={[250, 950 - 60]} metin="SCRATCH" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "release")} kaynak={[600, 665]} hedef={[1120, 460]} adet={60} aralik={0.06} omur={1.8}
          yayilma={280} kavis={-180} renk={RENK.altin} boyut={5} tohum="s01" hedefYayilma={260} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tYil} />}
      <BaslikBlok t={t} bas={tCatlak} satirlar={["ONE CRACK"]} x={1560} y={300} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={tSayi} vurgu="9,100" x={1560} y={410} boyut={150} genislik={520} />
      <Not t={t} bas={tParca} metin="tiny plastic particles (lab estimate)" x={1560} y={660} hiza="orta" genislik={640} boyut={36} />
    </>
  );
};

export default S01;

// Sahne 1 — mikrodalgada artık yemek; milyonlarca parçacık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBaslik = K(1, "three minutes");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={K(0, "leftovers")} bitis={tBaslik} capa={[560, 620]} konum={[1500, 640]} metin="LEFTOVERS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "plastic")} bitis={tBaslik} capa={[790, 545]} konum={[1500, 440]} metin="PLASTIC CONTAINER" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "released")} kaynak={[550, 560]} hedef={[760, 260]} adet={34} yayilma={380} hedefYayilma={300} renk={RENK.altin} tohum="s01" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "lab test")} metin={s.meta.etiket} y={880} />}
      <BaslikBlok t={t} bas={tBaslik} satirlar={s.meta.baslik!.satirlar} x={1490} y={220} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "millions")} vurgu="MILLIONS" not="of plastic particles" x={1490} y={480} genislik={520} boyut={112} />
      <VurguRozet t={t} bas={K(1, "per square")} vurgu="PER SQ CM" not="from some containers" x={1490} y={710} genislik={420} boyut={60} renk={RENK.lacivert} />
    </>
  );
};

export default S01;

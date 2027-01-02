import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMikro = K(0, "microwaved"), tKat = K(0, "three to nine"), tSivi = K(1, "liquid"), tHam = K(1, "raw ingredients"), tDok = K(2, "pour off");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 50, 1760])}>
        <Etiket t={t} bas={K(0, "beef patties")} capa={[790, 300]} konum={[320, 200]} metin="BEEF PATTIES" renk={RENK.altin} />
        <Etiket t={t} bas={tMikro} bitis={tSivi - 0.2} capa={[720, 400]} konum={[320, 400]} metin="UP TO 3 MIN" renk={RENK.altin} />
        <Etiket t={t} bas={tSivi} capa={[975, 640]} konum={[320, 640]} metin="DRAINED LIQUID" renk={RENK.mercan} />
        <Etiket t={t} bas={tHam} capa={[960, 840]} konum={[360, 840]} metin="RAW INGREDIENTS" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={tSivi} kaynak={[975, 560]} hedef={[962, 840]} adet={40} aralik={0.13} omur={1.1} yayilma={40} hedefYayilma={60} kavis={0} boyut={5} />
      </Kamera>
      <VurguRozet t={t} bas={tKat} vurgu="3–9×" not="less HCAs measured, lab tests" x={1660} y={250} genislik={420} boyut={130} />
      <BaslikBlok t={t} bas={tDok} satirlar={["POUR OFF", "THE JUICE"]} x={1640} y={650} boyut={100} hiza="orta" />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S44;

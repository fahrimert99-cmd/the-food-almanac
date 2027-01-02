// Sahne 14 — uyarı: yeni ikame kimyasallar, "PFOA'sız" etiketi.
import React from "react";
import { Baslik, Etiket, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYeni = K(1, "replacement"), tNew = K(1, "newer"), tAcs = K(1, "American Cancer"), tAz = K(1, "not been studied");
  const tEtk = K(2, "label"), tFree = K(2, "free of PFOA"), tEksik = K(2, "what is missing"), tHer = K(2, "not everything");
  const b = tEtk - 0.3;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tYeni} capa={[540, 620]} konum={[430, 920]} metin="REPLACEMENT CHEMICALS" renk={RENK.altin} />
        <Etiket t={t} bas={tNew} capa={[1040, 620]} konum={[1060, 920]} metin="NEWER" renk={RENK.altin} />
      </Kamera>
      <Ikon t={t} bas={0.3} bitis={b} ad="uyari" x={660} y={120} zemin={RENK.altin} />
      <Baslik t={t} bas={0.3} bitis={b} metin="ONE CAUTION" x={740} y={120} boyut={92} renk={RENK.lacivert} />
      <Not t={t} bas={tAz} bitis={b} metin="Not studied long enough to be fully understood" x={960} y={200} boyut={36} hiza="orta" genislik={1400} agirlik={800} />
      {s.sure > tAcs && <KaynakEtiketi t={t} metin="American Cancer Society" bas={tAcs} bitis={b} y={40} />}
      <Baslik t={t} bas={tFree} metin="“FREE OF PFOA”" x={960} y={110} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={tEksik} ad="onay" x={420} y={232} boyut={66} />
      <Not t={t} bas={tEksik} metin="what is missing" x={470} y={208} boyut={36} agirlik={800} />
      <Ikon t={t} bas={tHer} ad="carpi" x={1030} y={232} boyut={66} zemin={RENK.mercan} />
      <Not t={t} bas={tHer} metin="not everything that is there" x={1080} y={208} boyut={36} agirlik={800} />
    </>
  );
};

export default S14;

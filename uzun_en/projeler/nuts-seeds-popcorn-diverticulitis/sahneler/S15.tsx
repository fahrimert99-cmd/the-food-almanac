// Sahne 15 — terazi: vaka sayıları, sonra sık ve seyrek yiyenlerin karşılaştırılması.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.3;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 24, 1840])}>
        <Etiket t={t} bas={K(1, "frequent")} capa={[560, 540]} konum={[560, 890]} metin="FREQUENT EATERS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "rarely")} capa={[1360, 580]} konum={[1360, 890]} metin="RARELY ATE THEM" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "18 years")} bitis={cikis} metin="18 YEARS" x={70} y={180} boyut={84} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "801")} bitis={cikis} vurgu="801" not="developed diverticulitis" x={235} y={780} boyut={100} renk={RENK.mercan} genislik={370} />
      <VurguRozet t={t} bas={K(0, "383")} bitis={cikis} vurgu="383" not="bleeding from the pouches" x={1685} y={780} boyut={100} genislik={380} />
      <Baslik t={t} bas={K(1, "compared")} metin="NUTS + POPCORN" x={70} y={180} boyut={60} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "compared") + 0.3} metin="frequent vs rare eaters" x={74} y={230} boyut={30} />
    </>
  );
};

export default S15;

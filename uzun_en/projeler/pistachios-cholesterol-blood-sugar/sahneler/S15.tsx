// Sahne 15 — yarısı atıştırmalık, yarısı öğünde; yağ karşılaştırması.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "snack")} capa={[1330, 720]} konum={[1600, 450]} bitis={t2 - 0.2} metin="HALF AS SNACK" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "into meals")} capa={[620, 420]} konum={[260, 190]} bitis={t2 - 0.2} metin="HALF IN MEALS" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "more total fat")} vurgu="MORE" not="total fat" x={1640} y={140} genislik={400} />
      <VurguRozet t={t} bas={K(1, "saturated fat")} vurgu="SAME" not="saturated fat, still low" x={1640} y={370} genislik={400} renk={RENK.yesil} />
    </>
  );
};
export default S15;

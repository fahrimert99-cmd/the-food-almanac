// Sahne 57 — miktar ve "yerine ne koyduğun": kâse, muffin, cips.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDegis = K(1, "What the almonds replace");
  const tEkle = K(1, "rather than adding");
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [120, 80, 1720])}>
        <Etiket t={t} bas={K(0, "ounces")} bitis={tDegis - 0.3} capa={[790, 420]} konum={[1330, 300]} metin="ALMONDS" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "pastry")} capa={[1370, 610]} konum={[1370, 370]} metin="PASTRY" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "chips")} capa={[1550, 815]} konum={[1690, 570]} metin="CHIPS" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "one and a half")} bitis={tDegis - 0.3} vurgu="1½ OZ" not="A DAY OR MORE" x={280} y={150} genislik={390} />
      <Baslik t={t} bas={tDegis} bitis={tEkle - 0.35} metin="WHAT DO THEY REPLACE?" x={960} y={170} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tEkle} metin="SWAP, DON'T ADD" x={960} y={170} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S57;

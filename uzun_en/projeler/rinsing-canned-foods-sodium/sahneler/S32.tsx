// Sahne 32 — sekiz sebzenin yedisinde konserve en ucuz; kuşkonmaz istisna.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEski = K(2, "Those prices"), tSakla = K(3, "Cans");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1820])}>
        <Etiket t={t} bas={K(1, "Asparagus")} bitis={tSakla - 0.3} capa={[540, 350]} konum={[330, 200]} metin="THE EXCEPTION" renk={RENK.mercan} />
        <Etiket t={t} bas={tSakla} capa={[1370, 420]} konum={[1660, 300]} metin="CANS" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "seven")} bitis={tSakla - 0.3} vurgu="7 OF 8" not="vegetables: canned cheapest" x={1680} y={300} genislik={370} boyut={96} />
      <Baslik t={t} bas={tEski} bitis={tSakla - 0.3} metin="OLD PRICES" x={960} y={100} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "compare")} bitis={tSakla - 0.3} metin="Compare the shelf tags" x={960} y={180} boyut={36} renk={RENK.koyuYesil} hiza="orta" font="inter" />
      <Baslik t={t} bas={K(3, "keep much longer")} metin="KEEP MUCH LONGER" x={960} y={120} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S32;

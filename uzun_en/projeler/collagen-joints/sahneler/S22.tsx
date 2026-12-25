// Sahne 22 — farklı eklemler ve farklı ürünler; sırada yalnızca dizler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const durust = K(1, "honest part");
  const urun = K(0, "different kinds");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [45, 40, 1830])}>
        {/* kavanozlardaki anlamsız yazıları kapat */}
        {([[1032, 778, 136, 30], [1201, 785, 92, 24]] as const).map(([x, y, w, h]) => (
          <div key={x} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 8,
            background: "#FBFAF3", boxShadow: "0 0 4px 3px #FBFAF3" }} />
        ))}
        <Etiket t={t} bas={urun} capa={[380, 560]} konum={[360, 330]} metin="POWDERS" renk={RENK.altin} bitis={durust} />
        <Etiket t={t} bas={K(0, "collagen")} capa={[675, 815]} konum={[650, 990 - 70]} metin="CAPSULES" renk={RENK.mercan} bitis={durust} />
        <Etiket t={t} bas={K(0, "products")} capa={[1540, 640]} konum={[1700, 370]} metin="DRINKS" renk={RENK.yesil} bitis={durust} />
      </Kamera>
      <Baslik t={t} bas={K(0, "different joints")} bitis={urun} metin="DIFFERENT JOINTS" x={960} y={220} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={urun} bitis={durust} metin="DIFFERENT PRODUCTS" x={960} y={180} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={durust} metin="THE HONEST PART" x={960} y={135} boyut={84} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(1, "only at knees")} metin="ONLY KNEES" x={960} y={265} boyut={116} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S22;

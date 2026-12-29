// Sahne 47 — ikinci değişim: konserve somon/ton; üstte başlık, nesnelerde etiket.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" sinirla={false} pencere={kameraYolu(t, s.sure, [20, -55, 1900], [50, -35, 1840])}>
        <Etiket t={t} bas={K(0, "canned salmon")} capa={[720, 330]} konum={[360, 300]} metin="CANNED SALMON OR TUNA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "lower sodium")} capa={[480, 720]} konum={[330, 860]} metin="LOWER-SODIUM CANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "eat leftovers")} capa={[1250, 760]} konum={[1560, 860]} metin="LEFTOVERS: FEW DAYS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Second")} metin="SWAP 2: CANNED FISH" x={960} y={100} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Food and Drug")} metin="FDA: a lower risk choice" x={960} y={160} hiza="orta" boyut={38} genislik={800} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S47;

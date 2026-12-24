// Sahne 6 — iki kaşık = bir porsiyon: 32 g, 190 kalori, 7 g protein, 16 g yağ.
import React from "react";
import { Baslik, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 60, 1780])} />
      <Baslik t={t} bas={K(0, "2 tablespoons")} metin={b.satirlar[0]} x={1450} y={220} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "32 grams")} metin="one serving · about 32 g" x={1450} y={300} hiza="orta" genislik={640} boyut={38} />
      <VurguRozet t={t} bas={K(1, "190")} x={1450} y={390} vurgu={b.vurgu!} not={b.not} boyut={150} genislik={440} />
      <VurguRozet t={t} bas={K(1, "7 grams")} x={1295} y={690} vurgu="7 g" not="protein" boyut={76} genislik={270} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "16 grams")} x={1605} y={690} vurgu="16 g" not="fat" boyut={76} genislik={270} renk={RENK.lacivert} />
    </>
  );
};

export default S06;

// Sahne 51 — ölç: 2 yemek kaşığı; iki katı yaklaşık 400 kalori.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tOlc = K(0, "measure it"), tIki = K(1, "Two tablespoons"), tKat = K(1, "double that"), tKav = K(1, "from the jar"), t400 = K(2, "400 calories"), tKas = K(2, "real measuring spoon");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={tKat} capa={[830, 620]} konum={[900, 900]} metin="EASY TO DOUBLE" renk={RENK.mercan} />
        <Etiket t={t} bas={tKas} capa={[330, 520]} konum={[260, 240]} metin="MEASURING SPOON" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tOlc} satirlar={b.satirlar} x={1540} y={200} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={tIki} vurgu={b.vurgu!} not="usual serving" x={1540} y={300} genislik={440} />
      <Not t={t} bas={tKav} bitis={t400 - 0.3} metin="Easy to miss when eating from the jar" x={1540} y={540} hiza="orta" genislik={520} />
      <VurguRozet t={t} bas={t400} vurgu="≈ 400" not="calories if doubled" x={1540} y={540} genislik={440} renk={RENK.mercan} />
      <Not t={t} bas={tKas + 0.5} metin="Use it for a week" x={1540} y={790} hiza="orta" genislik={520} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S51;

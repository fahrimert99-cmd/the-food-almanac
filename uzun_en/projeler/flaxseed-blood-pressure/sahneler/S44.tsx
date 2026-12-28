// Sahne 44 — kalori ve lif: üstüne eklemek yerine yerine koy.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tYer = K(1, "use it in place");
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "ground flaxseed")} capa={[1190, 540]} konum={[1610, 800]} metin="GROUND FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={c[0].bas + 0.1} metin="CALORIES" x={210} y={200} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "count")} metin="COUNT TOO" x={210} y={295} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "70 calories")} vurgu="≈ 70" not="calories in 2 tbsp" x={200} y={380} genislik={300} />
      <VurguRozet t={t} bas={K(1, "3 grams")} vurgu="3 g" not="fiber" x={200} y={620} genislik={300} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tYer} metin="SWAP IT IN" x={1680} y={360} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "not only")} metin="Not only on top" x={1680} y={420} hiza="orta" genislik={380} agirlik={800} />
    </>
  );
};

export default S44;

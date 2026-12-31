// Sahne 53 — özet: tansiyonda küçük düşüş, ~3–7 puan, incelenen miktar.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Ortu, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPuan = K(1, "three");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [80, 60, 1760])}>
        <Etiket t={t} bas={K(0, "Chia")} bitis={K(1, "Pooled") - 0.2} capa={[650, 480]} konum={[330, 190]} metin="CHIA" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "top blood")} bitis={K(1, "Pooled") - 0.2} capa={[1360, 640]} konum={[1330, 320]} metin="TOP NUMBER: A LITTLE LOWER" renk={RENK.altin} />
      </Kamera>
      <Ortu a={0.55 * eout(ilerle(t, K(1, "Pooled") - 0.2, 0.5)) * (1 - eout(ilerle(t, K(2, "studied") - 0.3, 0.6)))} />
      <VurguRozet t={t} bas={tPuan} bitis={K(2, "studied") - 0.2} vurgu="≈ 3–7" not="points lower (pooled estimates)" x={960} y={300} boyut={200} genislik={760} />
      <Not t={t} bas={K(1, "mostly small")} bitis={K(2, "studied") - 0.2} metin="Mostly small and short trials" x={960} y={660} boyut={46} hiza="orta" agirlik={800} genislik={900} />
      <VurguRozet t={t} bas={K(2, "two and a half")} vurgu="2½–3" not="tablespoons a day · usual studied amount" x={1600} y={140} boyut={130} genislik={520} renk={RENK.koyuYesil} />
    </>
  );
};

export default S53;

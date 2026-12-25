// Sahne 29 — protein önce: mide en yavaş boşaldı; küçük çalışma, büyük doz (55 g).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKucuk = K(1, "tiny study");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 50, 1780])}>
        <Etiket t={t} bas={K(0, "stomachs emptied")} bitis={tKucuk - 0.3} capa={[730, 500]} konum={[1030, 330]} metin="SLOWER EMPTYING" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "protein came")} capa={[330, 420]} konum={[250, 160]} metin="PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "protein came")} satirlar={b.satirlar} x={1840} y={230} boyut={120} hiza="sag" />
      <Not t={t} bas={tKucuk} metin={b.not ?? ""} x={1840} y={440} hiza="sag" boyut={36} />
      <VurguRozet t={t} bas={K(1, "55")} vurgu="55 g" not="of whey, a large dose" x={1600} y={530} genislik={400} renk={RENK.mercan} />
      <Liste t={t} x={1340} y={780} boyut={36} aralik={70} genislik={520} isaret="nokta" ogeler={[
        { bas: K(1, "clue"), metin: "A clue", renk: RENK.yesil },
        { bas: K(1, "recipe"), metin: "Not a recipe", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S29;

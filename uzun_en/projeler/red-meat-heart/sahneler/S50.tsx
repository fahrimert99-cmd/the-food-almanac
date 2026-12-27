// Sahne 50 — 2. adım: küçük ve yağsız porsiyon.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [10, 10, 1900])}>
        <Etiket t={t} bas={K(1, "deck of cards")} capa={[690, 215]} konum={[1010, 130]} metin="DECK OF CARDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "lean cuts")} capa={[350, 540]} konum={[250, 900]} metin="LEAN CUT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "trim the fat")} capa={[780, 510]} konum={[900, 900]} metin="TRIM THE FAT" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Keep")} satirlar={s.meta.baslik!.satirlar} x={1520} y={270} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "three ounces")} vurgu="≈ 3 OZ" not="cooked, fresh red meat" x={1520} y={480} genislik={480} boyut={130} />
      <Liste t={t} x={1300} y={755} aralik={84} boyut={38} isaret="onay" genislik={560}
        ogeler={[{ bas: K(2, "lean cuts"), metin: "Choose lean cuts" }, { bas: K(2, "trim"), metin: "Trim visible fat" }]} />
    </>
  );
};

export default S50;

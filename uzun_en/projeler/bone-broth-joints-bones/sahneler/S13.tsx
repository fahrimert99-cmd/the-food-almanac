// Sahne 13 — ilginç ama dar bir ipucu: sınırlılıklar listesi.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, Not, Ikon } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDar = K(0, "narrow"), tG = K(1, "young men"), tUc = K(1, "three days"), tJel = K(1, "gelatin rather than broth"), tAgr = K(1, "did not measure");
  const tTest = K(2, "blood test"), tIlk = K(2, "first step"), tKanit = K(2, "not proof");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "clue")} capa={[940, 260]} konum={[520, 180]} renk={RENK.altin} metin="A CLUE" bitis={tDar + 0.1} />
        <Etiket t={t} bas={tTest} capa={[960, 800]} konum={[760, 610]} renk={RENK.altin} metin="BLOOD TEST ≠ RELIEF" />
      </Kamera>
      {/* sınırlılıklar sol üstteki boş kâğıtta, sonuç sağ üstte: fincan açık kalır */}
      <Baslik t={t} bas={tDar + 0.2} metin="A NARROW CLUE" x={70} y={170} boyut={88} renk={RENK.lacivert} />
      <Liste t={t} isaret="nokta" x={70} y={250} genislik={640} aralik={80} boyut={36} ogeler={[
        { bas: tG, metin: "Young men only", renk: RENK.altin },
        { bas: tUc, metin: "Lasted three days", renk: RENK.altin },
        { bas: tJel, metin: "Gelatin, not broth", renk: RENK.altin },
        { bas: tAgr, metin: "No pain or injury data", renk: RENK.altin },
      ]} />
      <Ikon t={t} bas={tIlk} ad="ok" x={1500} y={260} zemin={RENK.yesil} />
      <Not t={t} bas={tIlk} metin="A first step" x={1570} y={236} boyut={38} agirlik={800} />
      <Ikon t={t} bas={tKanit} ad="carpi" x={1500} y={390} zemin={RENK.mercan} />
      <Not t={t} bas={tKanit} metin="Not proof joints felt better" x={1570} y={342} boyut={38} agirlik={800} genislik={310} />
    </>
  );
};

export default S13;

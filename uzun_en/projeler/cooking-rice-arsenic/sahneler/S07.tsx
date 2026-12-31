// Sahne 7 — su altındaki tarla kesiti; etiketler ve topraktan yükselen parçacıklar.
import React from "react";
import { Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHareket = K(1, "dissolves");
  return (
    <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1830])}>
      {[345, 590, 970, 1420, 1665].map((x, i) => (
        <Parcaciklar key={x} t={t} bas={tHareket + i * 0.1} kaynak={[x, 920]} hedef={[x, 700]} adet={18} aralik={0.11} kavis={-40}
          yayilma={200} hedefYayilma={130} boyut={8} renk={RENK.altin} tohum={`s07-${i}`} />
      ))}
      <Etiket t={t} bas={K(0, "flooded fields")} capa={[470, 640]} konum={[330, 130]} metin="FLOODED FIELD" renk={RENK.lacivert} />
      <Etiket t={t} bas={K(1, "low in oxygen")} capa={[1550, 830]} konum={[1570, 135]} metin="LOW OXYGEN IN SOIL" renk={RENK.mercan} />
      <Etiket t={t} bas={K(1, "changes arsenic")} bitis={tHareket - 0.15} capa={[1130, 890]} konum={[950, 130]} metin="ARSENIC CHANGES FORM" renk={RENK.altin} />
      <Etiket t={t} bas={tHareket} capa={[1130, 890]} konum={[950, 130]} metin="DISSOLVES AND MOVES" renk={RENK.altin} />
    </Kamera>
  );
};

export default S07;

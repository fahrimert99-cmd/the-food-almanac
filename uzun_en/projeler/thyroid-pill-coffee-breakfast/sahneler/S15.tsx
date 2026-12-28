// Sahne 15 — sıvı ve yumuşak jel formlar; kendi başına değiştirme.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDegis = K(1, "don't switch"), tHekim = K(2, "conversation");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(0, "liquids")} capa={[433, 520]} konum={[190, 420]} metin="LIQUID" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "soft gel")} capa={[815, 750]} konum={[800, 560]} metin="SOFT GEL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "coffee")} bitis={tDegis - 0.2} capa={[1390, 480]} konum={[1110, 400]} metin="COFFEE" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "less bothered")} bitis={tDegis - 0.3} metin="LESS BOTHERED BY COFFEE" x={800} y={175} boyut={68}
        renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "small studies")} bitis={tDegis - 0.3} metin="seen in small studies" x={800} y={228} hiza="orta" genislik={700} />
      <Baslik t={t} bas={tDegis} metin="DON'T SWITCH ON YOUR OWN" x={800} y={175} boyut={72} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={tHekim} metin="Talk to your prescriber" x={800} y={228} hiza="orta" genislik={800} boyut={42} agirlik={800} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S15;

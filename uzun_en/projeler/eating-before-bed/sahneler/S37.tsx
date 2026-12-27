// Sahne 37 — yatmadan 1 saat içinde yiyen/içen: gece uyanık kalma olasılığı ~2 kat.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        <Etiket t={t} bas={K(0, "ate")} capa={[825, 715]} konum={[1150, 830]} metin="ATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "drank")} capa={[95, 600]} konum={[260, 890]} metin="OR DRANK" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "within an hour")} metin="WITHIN ONE HOUR OF BED" x={1490} y={130} genislik={700} hiza="orta" boyut={34}
        renk={RENK.altin} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "twice")} vurgu={`≈ ${b.vurgu!.toUpperCase()}`} not="the odds" x={1490} y={210} genislik={420} boyut={150}
        renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "being awake")} satirlar={b.satirlar} x={1490} y={580} boyut={112} hiza="orta" />
      <Not t={t} bas={K(0, "half an hour")} metin="for 30 minutes or more" x={1490} y={790} genislik={700} hiza="orta" boyut={40} />
    </>
  );
};

export default S37;

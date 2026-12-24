// Sahne 48 — yutma: kaşıktaki yoğun fıstık ezmesi.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(0, "Swallowing"), tKalin = K(1, "thick"), tYap = K(1, "sticky"), tCalisma = K(1, "one small study"), tCaba = K(1, "more effort");
  const [sc, al] = pop(t, tCalisma, 0.5);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 50, 1760])}>
        <Etiket t={t} bas={tKalin} capa={[740, 760]} konum={[500, 660]} metin="THICK" renk={RENK.altin} />
        <Etiket t={t} bas={tYap} capa={[860, 830]} konum={[900, 580]} metin="STICKY" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={bas} satirlar={["SWALLOWING"]} x={90} y={220} boyut={104} />
      <Not t={t} bas={K(0, "second concern")} metin="The second concern" x={94} y={296} />
      <div style={{ position: "absolute", left: 90, top: 372, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="ONE SMALL STUDY · OLDER ADULTS" renk={RENK.lacivert} boyut={24} />
      </div>
      <Not t={t} bas={tCaba} metin="More effort to swallow than other soft foods tested" x={94} y={456} genislik={520} boyut={36} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S48;

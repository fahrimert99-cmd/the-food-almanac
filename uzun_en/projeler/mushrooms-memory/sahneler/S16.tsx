// Sahne 16 — grupları karşılaştırır, sana söz vermez.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDegil = K(2, "does not mean");
  const [s1, a1] = pop(t, K(2, "adding mushrooms"), 0.5);
  const [s2, a2] = pop(t, K(2, "your own chance"), 0.5);
  const satir: React.CSSProperties = { position: "absolute", left: 1120, width: 660, display: "flex", justifyContent: "center" };
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "groups")} capa={[300, 520]} konum={[250, 160]} metin="ONE GROUP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "of people")} capa={[790, 555]} konum={[830, 290]} metin="ANOTHER GROUP" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={K(0, "careful")} bitis={K(1, "groups") - 0.1} ad="uyari" x={1450} y={330} boyut={170} zemin={RENK.altin} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <BaslikBlok t={t} bas={K(1, "groups")} satirlar={b.satirlar} x={1450} y={210} boyut={116} hiza="orta" />
      </div>
      <div style={{ ...satir, top: 450, opacity: a1, transform: `scale(${s1})` }}>
        <Hap metin="ADDING MUSHROOMS" renk={RENK.altin} boyut={34} />
      </div>
      <Ikon t={t} bas={tDegil} ad="carpi" x={1450} y={580} boyut={100} zemin={RENK.mercan} />
      <div style={{ ...satir, top: 650, opacity: a2, transform: `scale(${s2})` }}>
        <Hap metin="HALF YOUR OWN RISK" renk={RENK.mercan} boyut={34} />
      </div>
      <Not t={t} bas={K(2, "more than half")} metin={b.not!.toUpperCase()} x={1450} y={790} boyut={34} hiza="orta" agirlik={800} genislik={700} />
    </>
  );
};

export default S16;

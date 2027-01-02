// Sahne 44 — pratik okuma: hafif iz sorun değil; soyulma / metale inen çizik ise değiştir
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const r = K(2, "Replace the pan");
  const fl = K(2, "flaking");
  return (
    <AbsoluteFill>
      {/* tava küçültülüp sola alınır, sağda başlığa yer açılır */}
      <Kamera gorsel="tam/44" sinirla={false} pencere={kameraYolu(t, s.sure, [60, -165, 2420], [80, -140, 2360])}>
        {/* görsel kenarları kâğıda yumuşakça karışır */}
        <div style={{ position: "absolute", left: -2, top: -2, width: 1924, height: 1084, boxShadow: `inset 0 0 70px 50px ${RENK.kagit}` }} />
        <Etiket t={t} bas={K(1, "light surface marks")} bitis={r} capa={[640, 640]} konum={[640, 150]} metin="LIGHT MARKS" renk={RENK.yesil} />
        <Etiket t={t} bas={fl} capa={[240, 680]} konum={[420, 160]} metin="FLAKING" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "peeling")} capa={[900, 780]} konum={[1300, 900]} metin="PEELING" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "deeply scratched")} capa={[1010, 340]} konum={[1020, 160]} metin="DOWN TO METAL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "practical")} bitis={K(1, "A few")} metin="OUR PRACTICAL" x={1860} y={420} boyut={70} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(0, "reading")} bitis={K(1, "A few")} metin="READING" x={1860} y={505} boyut={70} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "not a reason")} bitis={r} metin="NO NEED" x={1860} y={420} boyut={96} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(1, "to panic")} bitis={r} metin="TO PANIC" x={1860} y={530} boyut={96} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={fl} metin="FLAKING OR" x={1860} y={420} boyut={96} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(2, "peeling")} metin="PEELING?" x={1860} y={530} boyut={96} renk={RENK.mercan} hiza="sag" />
      <Not t={t} bas={K(2, "down to the metal")} metin="time to replace it" x={1860} y={600} boyut={40} hiza="sag" />
    </AbsoluteFill>
  );
};
export default S44;

// Sahne 14 — hafif bellek sorunu: fark edilir ama demans değil.
import React from "react";
import { BaslikBlok, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// görselin kendi kâğıt tonu
const ZEMIN = "#F9F8F0";

const yama = (x: number, y: number, w: number, h: number, renk: string) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h,
    background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${renk} 0%, ${renk} 65%, transparent 100%)` }} />
);

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t1 = K(0, "noticeable"), t2 = K(0, "not severe");
  const [s1, a1] = pop(t, t1, 0.5);
  const [s2, a2] = pop(t, t2, 0.5);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {/* üstteki ince çizikler, anahtardaki sahte yazı ve görselin sert sağ kenarı */}
        {yama(125, 80, 100, 300, ZEMIN)}
        {yama(640, 20, 70, 250, ZEMIN)}
        {yama(478, 515, 82, 66, "#DDD3BF")}
        <div style={{ position: "absolute", left: 870, top: 0, width: 1050, height: 1080,
          background: `linear-gradient(to right, transparent, ${ZEMIN} 110px)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "memory")} satirlar={b.satirlar} x={1430} y={230} boyut={108} hiza="orta" />
      <div style={{ position: "absolute", left: 1130, top: 500, opacity: a1, transform: `scale(${s1})` }}>
        <Hap metin="NOTICEABLE" renk={RENK.yesil} boyut={40} />
      </div>
      <Ikon t={t} bas={t1} ad="onay" x={1580} y={537} boyut={80} />
      <div style={{ position: "absolute", left: 1130, top: 640, opacity: a2, transform: `scale(${s2})` }}>
        <Hap metin="SEVERE" renk={RENK.mercan} boyut={40} />
      </div>
      <Ikon t={t} bas={t2} ad="carpi" x={1580} y={677} boyut={80} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "called dementia")} metin={b.not!.toUpperCase()} x={1430} y={790} boyut={40} hiza="orta" agirlik={800} genislik={700} />
    </>
  );
};

export default S14;

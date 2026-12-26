// Sahne 3 — videonun vaadi: zamanlama ve doktor.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// kitaptaki sahte yazıları kapak/sayfa renginde yamayla örter
const YAMA = [
  { x: 268, y: 808, rx: 26, ry: 32, renk: "150,142,122" },
  { x: 622, y: 845, rx: 85, ry: 42, renk: "132,116,82" },
  { x: 562, y: 876, rx: 66, ry: 36, renk: "132,110,78" },
];

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1800])}>
        {YAMA.map((m) => (
          <div key={m.x} style={{ position: "absolute", left: m.x - m.rx, top: m.y - m.ry, width: 2 * m.rx, height: 2 * m.ry,
            background: `radial-gradient(ellipse closest-side, rgba(${m.renk},1) 0%, rgba(${m.renk},1) 68%, rgba(${m.renk},0) 100%)` }} />
        ))}
        <Etiket t={t} bas={K(0, "how to time")} capa={[1180, 540]} konum={[1550, 390]} metin="TIMING YOUR CUP" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "low iron")} capa={[1380, 700]} konum={[1590, 640]} metin="LOW IRON → DOCTOR" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={1500} y={160} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "tea or coffee")} metin="TEA OR COFFEE" x={1500} y={260} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;

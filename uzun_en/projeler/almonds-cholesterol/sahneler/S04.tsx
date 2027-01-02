// Sahne 4 — kanal adı ve "bademin içinde ne var".
import React from "react";
import { Baslik, Etiket, Hap, Kamera, MARKA, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sayfa köşelerindeki sahte harfler
const LEKE: [number, number][] = [[376, 158], [1595, 160], [368, 830], [1623, 832]];

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "The Food") - 0.1, 0.55);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        {LEKE.map(([x, y]) => (
          <div key={`${x}-${y}`} style={{ position: "absolute", left: x - 34, top: y - 30, width: 68, height: 60,
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, #F2EFE4 0%, #F2EFE4 62%, ${kagit(0)} 100%)` }} />
        ))}
        <Etiket t={t} bas={K(1, "inside")} capa={[950, 545]} konum={[1420, 360]} metin="INSIDE" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 210, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={MARKA.filigran} renk={RENK.altin} boyut={44} />
      </div>
      <Baslik t={t} bas={K(1, "actually")} metin="INSIDE AN ALMOND" x={960} y={752} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S04;

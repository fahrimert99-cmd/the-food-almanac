// Sahne 4 — kanal adı ve "neler ölçüldü".
import React from "react";
import { Baslik, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// [x, y, genişlik, yükseklik, renk] görsel koordinatında
const YAMA: [number, number, number, number, string][] = [
  [622, 480, 48, 36, "#E0DEC5"], [628, 533, 48, 30, "#EAE7D1"], [500, 502, 46, 44, "#E6E4D0"],
];

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAd = K(0, "The Food");
  const son = MARKA.filigran.split(" ");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        {/* şişedeki uydurma ölçek yazıları */}
        {YAMA.map(([x, y, w, h, renk], i) => (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h,
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${renk} 0%, ${renk} 60%, transparent 100%)` }} />
        ))}
      </Kamera>
      <Baslik t={t} bas={tAd} metin={son.slice(0, -1).join(" ")} x={60} y={230} boyut={72} renk={RENK.lacivert} />
      <Baslik t={t} bas={tAd + 0.18} metin={son[son.length - 1]} x={60} y={325} boyut={86} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what was")} metin="WHAT WAS" x={1870} y={320} boyut={54} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "measured")} metin="MEASURED?" x={1870} y={392} boyut={54} hiza="sag" renk={RENK.altin} />
    </>
  );
};

export default S04;

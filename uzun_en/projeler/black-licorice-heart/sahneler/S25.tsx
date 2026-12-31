// Sahne 25 — tansiyon +7 / +4; hücre dışı sıvı yarım litre arttı
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(1, "two cups"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 16, 1850])}>
        {/* kaptaki sahte ölçek yazıları temiz suyla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="su25" x1="0" x2="1">
              <stop offset="0" stopColor="#AFC9D1" /><stop offset="0.25" stopColor="#D8E8EA" />
              <stop offset="0.65" stopColor="#C4DAE0" /><stop offset="1" stopColor="#A9C3CC" />
            </linearGradient>
            <linearGradient id="kg25" gradientUnits="userSpaceOnUse" x1="1160" x2="1228">
              <stop offset="0" stopColor="#F6F4ED" stopOpacity="0" /><stop offset="1" stopColor="#F6F4ED" />
            </linearGradient>
          </defs>
          {/* sağdaki kâğıt dikişi */}
          <rect x={1160} y={0} width={760} height={1080} fill="url(#kg25)" />
          <path d="M 217 368 C 260 418 505 418 560 368 L 556 735 C 520 790 270 790 224 735 Z" fill="url(#su25)" />
          <path d="M 217 368 C 260 418 505 418 560 368" fill="none" stroke="#5C7F8C" strokeWidth={3} />
          <path d="M 250 430 L 254 715 M 272 436 L 275 700 M 528 432 L 525 712" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d={`M ${222 + (i % 2) * 4} ${425 + i * 13} l 26 5 M ${552 - (i % 2) * 4} ${425 + i * 13} l -34 6`}
              stroke="#4F6E7A" strokeWidth={2} opacity={0.45} />
          ))}
          <path d="M 228 738 C 280 778 500 778 552 738" fill="none" stroke="#5C7F8C" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(1, "Fluid")} capa={[390, 540]} konum={[520, 80]} metin="FLUID OUTSIDE CELLS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "7 points") - 0.3} metin="ON TOP" x={1280} y={190} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "7 points")} vurgu="+7" not="points, about" x={1280} y={245} genislik={330} boyut={120} renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "4 on")} metin="BOTTOM" x={1660} y={190} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "4 on") + 0.1} vurgu="+4" not="points" x={1660} y={245} genislik={330} boyut={120} />
      <Baslik t={t} bas={K(1, "Fluid")} metin={b?.satirlar[0] ?? "EXTRA FLUID"} x={1470} y={545} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "half")} vurgu={b?.vurgu ?? "½ L"} not={b?.not} x={1470} y={605} genislik={400} boyut={130} />
      <div style={{ position: "absolute", left: 1470, top: 865, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="ROUGHLY TWO CUPS" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S25;

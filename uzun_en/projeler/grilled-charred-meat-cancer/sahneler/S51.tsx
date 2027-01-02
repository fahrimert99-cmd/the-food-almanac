// Sahne 51 — balık 145 F; renge bakarak karar verme.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Cam termometredeki sahte rakamlar temiz bir ölçek tüpüyle örtülür.
const Tup = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(1368 486) rotate(42.5)">
      <rect x={0} y={-25} width={370} height={50} rx={12} fill="#F4F2EA" stroke="#302822" strokeWidth={3} />
      <line x1={8} y1={8} x2={300} y2={8} stroke="#B4453A" strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={20 + i * 14} y1={-22} x2={20 + i * 14} y2={i % 4 ? -12 : -5} stroke="#302822" strokeWidth={2} />
      ))}
    </g>
  </svg>
);

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "not a reliable sign"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Tup />
        <Etiket t={t} bas={K(0, "Fish")} capa={[640, 520]} konum={[300, 330]} metin="FISH" renk={RENK.koyuYesil} boyut={34} />
        <Etiket t={t} bas={K(1, "color")} capa={[1130, 650]} konum={[960, 880]} metin="COLOR CAN MISLEAD" renk={RENK.mercan} boyut={30} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "145")} bitis={K(1, "And") - 0.1} metin="FISH: 145°F" x={960} y={165} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "don't judge")} metin="DON'T JUDGE BY COLOR" x={960} y={165} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(1, "don't judge") + 0.2} ad="carpi" x={1580} y={165} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 960, top: 240, opacity: al, transform: `translate(-50%,0) scale(${sc})` }}>
        <Hap metin="NOT A RELIABLE SIGN OF SAFETY" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S51;

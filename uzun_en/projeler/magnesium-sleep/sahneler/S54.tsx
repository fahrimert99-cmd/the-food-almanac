// Sahne 54 — AASM güçlü öneri, 4–8 seans.
import React from "react";
import { BaslikBlok, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, Ikon, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "It usually");
  const [sc, al] = pop(t, K(0, "strong recommendation"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 20, 1850])}>
        {/* bozuk saat kadranı yeniden çizildi */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={696} cy={171} r={50} fill="#e6e3d6" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={696 + 38 * Math.sin(a)} y1={171 - 38 * Math.cos(a)} x2={696 + 46 * Math.sin(a)} y2={171 - 46 * Math.cos(a)} stroke="#2f2b26" strokeWidth={3} />;
          })}
          <path d="M 696 171 L 716 153 M 696 171 L 736 169" stroke="#2f2b26" strokeWidth={4} strokeLinecap="round" />
          <circle cx={696} cy={171} r={4} fill="#2f2b26" />
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "American")} metin={s.meta.etiket!} />
      <Not t={t} bas={K(0, "American Academy")} bitis={t2} metin="American Academy of Sleep Medicine" x={1590} y={250} boyut={44} hiza="orta" genislik={520} agirlik={800} />
      <Ikon t={t} bas={K(0, "strong recommendation")} bitis={t2} ad="onay" x={1590} y={460} boyut={130} />
      <div style={{ position: "absolute", left: 1590, top: 600, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, t2) }}>
        <Hap metin="STRONG RECOMMENDATION" renk={RENK.yesil} boyut={28} />
      </div>
      <Not t={t} bas={K(0, "long-lasting")} bitis={t2} metin="for long-lasting insomnia in adults" x={1590} y={680} hiza="orta" genislik={520} />
      <BaslikBlok t={t} bas={K(1, "four to eight")} satirlar={b.satirlar} x={1590} y={380} boyut={160} hiza="orta" />
      <Not t={t} bas={K(1, "sessions")} metin="it usually takes about" x={1590} y={670} boyut={40} hiza="orta" genislik={480} />
    </>
  );
};

export default S54;

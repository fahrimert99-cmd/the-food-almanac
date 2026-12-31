// Tohum suda jel kılıf geliştirir (temsili şema)
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Ikon, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// ortada, kelimesiyle beliren hap
const PopHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const a = eout(ilerle(t, K(1, "each seed"), 0.5));
  const g = einout(ilerle(t, K(1, "grows"), 1.6));
  const aG = eout(ilerle(t, K(1, "gel"), 0.4));
  const cx = 1330, cy = 530;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(0, "soaks up")} capa={[380, 520]} konum={[960, 800]} metin="SOAKS UP LIQUID" renk={RENK.lacivert} bitis={K(2, "That gel") - 0.2} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Stir chia")} satirlar={b.satirlar} x={1330} y={170} boyut={100} hiza="orta" adim={K(1, "gel") - K(1, "Stir chia")} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={a}>
          <circle cx={cx} cy={cy} r={70 + 100 * g} fill="#9FC3CF" fillOpacity={0.38 * g} stroke="#5E8C9B" strokeWidth={4} strokeOpacity={g} />
          <ellipse cx={cx} cy={cy} rx={62} ry={48} fill="#6F6257" stroke={RENK.murekkep} strokeWidth={5} />
          <ellipse cx={cx - 18} cy={cy - 14} rx={18} ry={10} fill="#fff" opacity={0.35} />
          <line x1={cx + 140} y1={cy} x2={cx + 240} y2={cy} stroke={RENK.lacivert} strokeWidth={3} strokeDasharray="8 8" opacity={aG} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: cx + 250, top: cy - 22, opacity: aG, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>GEL COAT</div>
      <div style={{ position: "absolute", left: cx, top: cy + 190, transform: "translateX(-50%)", opacity: a * sol(t, 1e9), fontFamily: INTER,
        fontWeight: 700, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      <PopHap t={t} bas={K(2, "chia pudding")} metin="PUDDING · NO COOKING" x={1330} y={800} />
      <PopHap t={t} bas={K(2, "respect")} metin="HANDLE WITH CARE" x={1360} y={890} />
      <Ikon t={t} bas={K(2, "respect")} ad="uyari" x={1110} y={890} boyut={72} zemin={RENK.altin} />
    </>
  );
};

export default S08;

// Sahne 41 — küçük porsiyon: çizim bardaklar (görseldeki kadeh anlatıma uymadığı için kullanılmadı).
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const aK = eout(ilerle(t, 0.1, 0.6));
  const dolu = eout(ilerle(t, K(0, "only a third"), 1.0));
  const [sb, ab] = pop(t, K(1, "much smaller"), 0.6);
  // küçük bardak: taban y=850; büyük bardak aynı tabanda
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={260} x2={1300} y1={852} y2={852} stroke={RENK.murekkep} strokeOpacity={0.35} strokeWidth={4} />
        <g opacity={aK}>
          <clipPath id="k41"><path d="M400 610 L640 610 L612 848 L428 848 Z" /></clipPath>
          <rect x={390} y={850 - 160 * dolu} width={260} height={160 * dolu} fill="#E8912D" clipPath="url(#k41)" />
          <path d="M400 610 L428 848 L612 848 L640 610" fill="none" stroke={RENK.murekkep} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={520} cy={610} rx={120} ry={16} fill="none" stroke={RENK.murekkep} strokeWidth={5} />
        </g>
        <g opacity={ab} transform={`translate(1040 850) scale(${sb}) translate(-1040 -850)`}>
          <path d="M880 250 L930 848 L1150 848 L1200 250" fill="#fff" fillOpacity={0.5} stroke={RENK.murekkep} strokeWidth={7} strokeLinejoin="round" />
          <path d="M895 430 L930 845 L1150 845 L1185 430 Z" fill="#E8912D" opacity={0.3} />
          <ellipse cx={1040} cy={250} rx={160} ry={20} fill="none" stroke={RENK.murekkep} strokeWidth={5} />
        </g>
      </svg>
      <Etiket t={t} bas={K(0, "juice")} capa={[410, 650]} konum={[400, 480]} metin="JUICE SERVING" renk={RENK.altin} />
      <Etiket t={t} bas={K(1, "glass most")} capa={[1196, 300]} konum={[1300, 160]} metin="GLASS WE POUR" renk={RENK.mercan} />
      {b.satirlar.map((m, k) => (
        <Baslik key={m} t={t} bas={K(0, "serving") + k * 0.18} metin={m} x={1600} y={330 + k * 112} boyut={100} hiza="orta"
          renk={k ? RENK.koyuYesil : RENK.lacivert} />
      ))}
      <VurguRozet t={t} bas={K(0, "third")} vurgu={b.vurgu!} not={b.not} x={1600} y={520} genislik={440} />
      <div style={{ position: "absolute", left: 260, top: 884, opacity: aK, fontFamily: INTER, fontWeight: 700, fontSize: 22,
        letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </AbsoluteFill>
  );
};

export default S41;

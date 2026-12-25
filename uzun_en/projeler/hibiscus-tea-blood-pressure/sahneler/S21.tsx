// Sahne 21 — başta en yüksek 30 gönüllü (129+): hibisküs içenlerde yaklaşık 13 puan düşüş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, INTER, ANTON, pop, eout, ilerle } from "../kutuphane";

// basınç göstergesindeki bozuk rakamları temiz kadranla örter
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(292 685) rotate(-8)">
      <ellipse rx={71} ry={74} fill="#F4F1E8" />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={0} y1={-66} x2={0} y2={i % 3 ? -59 : -52} stroke="#2E2A28" strokeWidth={i % 3 ? 2 : 3.5} transform={`rotate(${i * 15})`} />
      ))}
      <line x1={8} y1={8} x2={-36} y2={-44} stroke="#1f1c1b" strokeWidth={6} strokeLinecap="round" />
      <circle r={11} fill="#4A4542" />
    </g>
  </svg>
);

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const t30 = K(0, "30 volunteers");
  const [sc, al] = pop(t, K(0, "129"), 0.55);
  const a30 = eout(ilerle(t, t30, 0.4));
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "drinking hibiscus")} capa={[560, 500]} konum={[880, 350]} metin="HIBISCUS DRINKERS" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "started highest")} satirlar={b?.satirlar ?? []} x={1480} y={190} boyut={112} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 30 }, (_, i) => {
          const p = eout(ilerle(t, t30 + i * 0.03, 0.3));
          const x = 1246 + (i % 10) * 52, y = 420 + Math.floor(i / 10) * 52;
          return (
            <g key={i} opacity={p} fill={RENK.koyuYesil}>
              <circle cx={x} cy={y - 10} r={9} />
              <path d={`M ${x - 17} ${y + 22} C ${x - 17} ${y - 6} ${x + 17} ${y - 6} ${x + 17} ${y + 22} Z`} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1480, top: 570, transform: "translateX(-50%)", opacity: a30, fontFamily: INTER, fontWeight: 800,
        fontSize: 32, letterSpacing: 3, color: RENK.lacivert, whiteSpace: "nowrap" }}>30 VOLUNTEERS</div>
      <div style={{ position: "absolute", left: 1480, top: 635, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "8px 34px", fontFamily: ANTON, fontSize: 46 }}>STARTED AT 129+</div>
      <VurguRozet t={t} bas={K(0, "13 points") - 0.05} vurgu={b?.vurgu ?? "–13"} not={b?.not} x={1480} y={740} genislik={420} boyut={100} />
    </>
  );
};

export default S21;

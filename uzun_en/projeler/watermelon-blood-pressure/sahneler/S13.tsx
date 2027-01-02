import React from "react";
import { Baslik, INTER, Kamera, Not, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFell = K(0, "fell by");
  // ibre "fell by" anında biraz geri döner
  const aci = 150 - 28 * einout(ilerle(t, tFell, 1.4));
  const r = (aci * Math.PI) / 180;
  const [sm, am] = pop(t, K(1, "real signal"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1810])}>
        {/* bozuk rakamlı kadranın üstüne temiz kadran */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={576} cy={351} rx={107} ry={111} fill="#F4F2EA" stroke="#55544f" strokeWidth={3} />
          {Array.from({ length: 41 }, (_, i) => {
            const a = ((135 + (270 * i) / 40) * Math.PI) / 180, k = i % 5 === 0 ? 0.74 : 0.86;
            return <line key={i} x1={576 + Math.cos(a) * 99 * k} y1={351 + Math.sin(a) * 103 * k} x2={576 + Math.cos(a) * 99}
              y2={351 + Math.sin(a) * 103} stroke="#222" strokeWidth={i % 5 === 0 ? 4 : 1.8} />;
          })}
          <line x1={576 - Math.cos(r) * 24} y1={351 - Math.sin(r) * 24} x2={576 + Math.cos(r) * 82} y2={351 + Math.sin(r) * 82}
            stroke="#1d1d1d" strokeWidth={7} strokeLinecap="round" />
          <circle cx={576} cy={351} r={13} fill="#2a2a2a" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "older adults")} metin="OLDER ADULTS" x={1520} y={180} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "4 points")} vurgu="–4" not="mm Hg systolic (top)" x={1330} y={290} genislik={340} boyut={130} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "2 and a half")} vurgu="–2.5" not="mm Hg diastolic (bottom)" x={1710} y={290} genislik={340} boyut={130} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "compared with")} metin="vs. control groups · watermelon and citrulline pooled" x={1520} y={560}
        hiza="orta" genislik={640} boyut={30} />
      <div style={{ position: "absolute", left: 1520, top: 730, transform: `translate(-50%,0) scale(${sm})`, opacity: am, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 36px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 2 }}>MODEST, BUT REAL SIGNAL</div>
    </>
  );
};

export default S13;

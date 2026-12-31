// Sahne 27 — 2003 çalışması: iki grup, herkes günde 100 g, 4 hafta.
import React from "react";
import { Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "Everyone") - 0.1;
  const gruplar = [
    { bas: K(0, "high blood pressure"), metin: "HIGH BLOOD PRESSURE", renk: RENK.mercan },
    { bas: K(0, "healthy volunteers"), metin: "HEALTHY VOLUNTEERS", renk: RENK.yesil },
  ];
  const [sc, al] = pop(t, K(1, "every day"), 0.5);
  const [sc2, al2] = pop(t, K(1, "four weeks"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({ background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
    padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" });
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        {/* kadrandaki bozuk rakamlar: temiz, rakamsız kadran */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={736} cy={729} r={171} fill="#EEEADB" stroke="#4A463E" strokeWidth={4} />
          {Array.from({ length: 40 }, (_, i) => (
            <line key={i} x1={736} y1={729 - 160} x2={736} y2={729 - (i % 5 ? 145 : 132)} stroke="#2E2A26" strokeWidth={i % 5 ? 2.5 : 5}
              transform={`rotate(${i * 9} 736 729)`} />
          ))}
          <line x1={705} y1={755} x2={845} y2={652} stroke="#1F1C1A" strokeWidth={10} strokeLinecap="round" />
          <circle cx={736} cy={729} r={17} fill="#57534B" stroke="#1F1C1A" strokeWidth={4} />
        </svg>
        <Etiket t={t} bas={K(1, "licorice")} capa={[420, 300]} konum={[190, 440]} metin="LICORICE" renk={RENK.altin} />
      </Kamera>
      {gruplar.map((g, i) => {
        const [a, b] = pop(t, g.bas, 0.5);
        return (
          <div key={g.metin} style={{ position: "absolute", right: 60, top: 140 + i * 92, transform: `scale(${a})`,
            opacity: b * sol(t, gecis), ...hap(g.renk) }}>{g.metin}</div>
        );
      })}
      <VurguRozet t={t} bas={K(1, "100 grams")} vurgu="100 g" not="about 3½ ounces" x={1610} y={130} genislik={420} />
      <div style={{ position: "absolute", right: 110, top: 355, transform: `scale(${sc})`, opacity: al, ...hap(RENK.lacivert) }}>EVERY DAY</div>
      <div style={{ position: "absolute", right: 110, top: 445, transform: `scale(${sc2})`, opacity: al2, ...hap(RENK.lacivert) }}>FOR 4 WEEKS</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S27;

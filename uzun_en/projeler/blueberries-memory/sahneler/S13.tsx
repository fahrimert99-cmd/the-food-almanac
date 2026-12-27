// Sahne 13 — sonuç ve sınırları: iki kelime testi, ayrı çalışmadan karşılaştırma grubu, 9 kişi.
import React from "react";
import { INTER, IkonYol, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, ANTON } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBut = K(1, "But"), tNine = K(1, "nine people");
  const hap = (bas: number, metin: string, renk: string, ikon?: boolean) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "16px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 36, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        {ikon && <IkonYol ad="onay" boyut={40} renk={renk} />}
        {metin}
      </div>
    );
  };
  const satir: React.CSSProperties = { position: "absolute", left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 36 };
  const aFew = eout(ilerle(t, K(1, "very few"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 10, 1920], [70, 60, 1780])} />
      <div style={{ ...satir, top: 190, opacity: sol(t, tBut) }}>
        {hap(K(0, "word pairs"), "WORD PAIRS", RENK.yesil, true)}
        {hap(K(0, "word list"), "WORD LIST", RENK.yesil, true)}
      </div>
      <div style={{ ...satir, top: 150, opacity: eout(ilerle(t, K(1, "comparison group"), 0.3)) * sol(t, tNine - 0.1) }}>
        {hap(K(1, "comparison group"), "COMPARISON GROUP", RENK.lacivert)}
        {hap(K(1, "separate study"), "FROM A SEPARATE STUDY", RENK.mercan)}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 9 }, (_, i) => {
          const [sc, al] = pop(t, tNine + i * 0.07, 0.4);
          const x = 960 + (i - 4) * 92, y = 166;
          return (
            <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`} fill={RENK.lacivert}>
              <circle cx={0} cy={-34} r={22} />
              <path d="M -34 44 C -34 -20 34 -20 34 44 Z" />
            </g>
          );
        })}
      </svg>
      <div style={{ ...satir, top: 222, opacity: aFew }}>
        <span style={{ fontFamily: ANTON, fontSize: 56, color: RENK.mercan }}>VERY FEW PEOPLE</span>
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S13;

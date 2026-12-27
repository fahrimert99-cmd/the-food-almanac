// Sahne 44 — çubuk grafik: çeyrek çay kaşığında potasyum (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 360, GY = 450, GW = 1200, GH = 340;

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const bas = [K(1, "350") - 0.05, K(2, "690") - 0.05];
  const adBas = [K(1, "Morton Lite"), K(2, "Salt Substitute")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: "", renk: i ? RENK.koyuYesil : RENK.yesil, bas: bas[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(1, "quarter"), 0.6));
  const [sf, af] = pop(t, K(2, "sodium free"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={208} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 272, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={K(1, "quarter") + 0.3} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={760} />
      {g.cubuklar.map((c, i) => (
        <div key={c.etiket} style={{ position: "absolute", left: GX + (GW / 2) * (i + 0.5), top: GY + GH + 18, transform: "translateX(-50%)",
          opacity: eout(ilerle(t, adBas[i], 0.4)), fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>
          Morton {c.etiket}
        </div>
      ))}
      <div style={{ position: "absolute", left: GX + GW * 0.75, top: GY + GH + 64, transform: `translateX(-50%) scale(${sf})`, opacity: af,
        border: `3px solid ${RENK.altin}`, background: RENK.kagitAcik, borderRadius: 999, padding: "2px 20px", fontFamily: INTER, fontWeight: 800,
        fontSize: 22, letterSpacing: 2, color: RENK.altin, whiteSpace: "nowrap" }}>SODIUM FREE</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 914, opacity: eout(ilerle(t, 1.2, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S44;

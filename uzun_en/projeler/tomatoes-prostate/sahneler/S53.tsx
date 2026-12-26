// Sahne 53 — kanıt özeti: sosta etiket, sağda üç bulgu kartı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Bulgu: React.FC<{ t: number; bas: number; altBas: number; ust: string; metin: string; renk: string; top: number }> = ({
  t, bas, altBas, ust, metin, renk, top,
}) => {
  const p = eout(ilerle(t, bas, 0.55));
  const a = eout(ilerle(t, altBas, 0.5));
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1180, top, width: 700, height: 160, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
      background: RENK.kagitAcik, borderLeft: `14px solid ${renk}`, borderRadius: 20, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
      padding: "22px 26px", boxSizing: "border-box", fontFamily: INTER }}>
      <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.gri }}>{ust}</div>
      <div style={{ opacity: a, marginTop: 10, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>{metin}</div>
    </div>
  );
};

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["", ""];
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "tomato products")} capa={[400, 300]} konum={[330, 110]} metin="TOMATO PRODUCTS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "sauce")} capa={[660, 500]} konum={[820, 130]} metin="ESPECIALLY SAUCE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "somewhat")} satirlar={[b[0]]} x={1184} y={180} boyut={104} renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(1, "Other")} satirlar={[b[1]]} x={1184} y={292} boyut={104} renkler={[RENK.mercan]} />
      <Bulgu t={t} bas={K(0, "observational")} altBas={K(0, "somewhat")} ust="LARGE OBSERVATIONAL STUDIES" metin="Somewhat lower risk" renk={RENK.yesil} top={390} />
      <Bulgu t={t} bas={K(1, "Other")} altBas={K(1, "no clear")} ust="OTHER STUDIES" metin="No clear link" renk={RENK.altin} top={575} />
      <Bulgu t={t} bas={K(2, "newer")} altBas={K(2, "was weak")} ust="NEWER HARVARD DATA · LYCOPENE" metin="Weak link overall" renk={RENK.mercan} top={760} />
    </>
  );
};

export default S53;

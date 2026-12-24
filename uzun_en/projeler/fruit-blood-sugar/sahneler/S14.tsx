// Sahne 14 — net ilişki görülmeyen meyveler; kuru erik (prunes) belirsiz.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.15, t4 = c[3].bas - 0.15;
  // kuru erik belirsizlik çizgisi: sayı yok, temsili
  const aP = eout(ilerle(t, K(3, "Prunes"), 0.5));
  const aY = eout(ilerle(t, K(3, "good direction"), 0.6));
  const aG = eout(ilerle(t, K(3, "uncertainty"), 0.9));
  const X = 1480, Y = 700;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "Oranges")} bitis={t2} capa={[280, 270]} konum={[170, 100]} metin="ORANGES" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "peaches")} bitis={t2} capa={[410, 430]} konum={[640, 100]} metin="PEACHES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "plums")} bitis={t2} capa={[640, 500]} konum={[1140, 560]} metin="PLUMS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "apricots")} bitis={t2} capa={[700, 690]} konum={[1150, 710]} metin="APRICOTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "strawberries")} bitis={t2} capa={[840, 780]} konum={[1180, 860]} metin="STRAWBERRIES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "no clear")} satirlar={s.meta.baslik?.satirlar ?? []} x={1480} y={230} boyut={130} hiza="orta" />
      <Liste t={t} x={1160} y={520} aralik={100} boyut={38} genislik={700} isaret="nokta" ogeler={[
        { bas: K(1, "bad"), metin: "Not “bad” fruit", renk: RENK.altin, bitis: t4 },
        { bas: K(2, "benefit or a harm"), metin: "No benefit or harm shown", renk: RENK.altin, bitis: t4 },
      ]} />
      {aP > 0 && (
        <>
          <div style={{ position: "absolute", left: X, top: Y - 190, transform: "translateX(-50%)", opacity: aP, fontFamily: INTER,
            fontWeight: 800, fontSize: 40, letterSpacing: 4, color: RENK.lacivert }}>PRUNES</div>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={aP}>
              <line x1={X - 330} x2={X + 330} y1={Y} y2={Y} stroke={RENK.murekkep} strokeOpacity={0.35} strokeWidth={4} />
              <line x1={X} x2={X} y1={Y - 70} y2={Y + 70} stroke={RENK.murekkep} strokeWidth={4} strokeDasharray="10 8" />
            </g>
            <g opacity={aG}>
              <line x1={X - 90 - 170 * aG} x2={X - 90 + 230 * aG} y1={Y} y2={Y} stroke={RENK.altin} strokeWidth={16} strokeLinecap="round" />
            </g>
            <circle cx={X - 90 * aY} cy={Y} r={20} fill={RENK.koyuYesil} stroke="#fff" strokeWidth={5} opacity={aP} />
          </svg>
          <Hap metin="LOWER RISK" renk={RENK.yesil} style={{ position: "absolute", left: X - 210, top: Y + 100, transform: "translateX(-50%)", opacity: aY, whiteSpace: "nowrap" }} />
          <Hap metin="HIGHER RISK" renk={RENK.mercan} style={{ position: "absolute", left: X + 210, top: Y + 100, transform: "translateX(-50%)", opacity: aY, whiteSpace: "nowrap" }} />
          <div style={{ position: "absolute", left: X, top: Y + 170, transform: "translateX(-50%)", opacity: aG, whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>Too uncertain to be sure</div>
          <div style={{ position: "absolute", left: X, top: Y - 128, transform: "translateX(-50%)", opacity: aP, fontFamily: INTER,
            fontWeight: 700, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S14;

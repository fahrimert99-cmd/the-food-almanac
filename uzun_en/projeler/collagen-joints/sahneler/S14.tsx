// Sahne 14 — iki eş kâse: plasebo; iyi/kötü haftalar ve beklenti.
import React from "react";
import { Img, staticFile, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

const P = ({ t, bas, bitis = 1e9, x, y, metin }: { t: number; bas: number; bitis?: number; x: number; y: number; metin: string }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHafta = K(1, "Knee pain"), tBek = K(1, "expecting relief"), tAdil = K(2, "fair trial");
  const aG = eout(ilerle(t, tHafta, 0.5)) * sol(t, tAdil);
  const p = ilerle(t, tHafta, 3.2);
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 28 };
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* sağ alttaki sahte imza örtülür */}
        <Img src={staticFile("img/tam/14.jpg")} style={{ position: "absolute", left: 130, top: -4, width: 1920, height: 1080,
          clipPath: "ellipse(72px 32px at 1508px 842px)" }} />
        <Etiket t={t} bas={K(0, "placebo")} capa={[1420, 500]} konum={[1420, 930]} metin="PLACEBO" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "placebo") + 0.3} capa={[520, 500]} konum={[520, 930]} metin="COLLAGEN" renk={RENK.koyuYesil} />
      </Kamera>
      {aG > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
          <rect x={430} y={40} width={1060} height={235} rx={28} fill="#FCF8EC" stroke={RENK.altin} strokeWidth={3} />
          <path d="M 500 150 C 570 70 650 70 720 150 S 870 230 940 150 S 1090 75 1160 140 S 1330 220 1420 130" fill="none"
            stroke={RENK.lacivert} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          <text x={610} y={76} textAnchor="middle" opacity={eout(ilerle(t, K(1, "good weeks"), 0.4))} style={{ ...yazi, fill: RENK.koyuYesil }}>GOOD WEEKS</text>
          <text x={830} y={238} textAnchor="middle" opacity={eout(ilerle(t, K(1, "bad weeks"), 0.4))} style={{ ...yazi, fill: RENK.mercan }}>BAD WEEKS</text>
          <text x={1465} y={261} textAnchor="end" style={{ ...yazi, fontSize: 18, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
      <P t={t} bas={tBek} bitis={tAdil} x={960} y={298} metin="EXPECTING RELIEF" />
      <P t={t} bas={tAdil} x={960} y={120} metin="A FAIR TRIAL" />
      <P t={t} bas={tAdil + 0.3} x={650} y={220} metin="NATURAL UPS AND DOWNS" />
      <P t={t} bas={K(2, "both")} x={1290} y={220} metin="EXPECTATION" />
    </>
  );
};

export default S14;

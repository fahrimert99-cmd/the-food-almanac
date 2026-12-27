// Sahne 2 — önceki çalışma: tabak sağa kaydırıldı, solda başlık ve temsili oklar.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kagit, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = ilerle(t, 0, s.sure + 0.7);
  const tBig = K(0, "bigger drop"), tRep = K(1, "replaced");
  const pA = eout(ilerle(t, K(0, "earlier study") + 0.4, 0.7));
  const pB = eout(ilerle(t, tBig, 0.9));
  const sonme = 1 - eout(ilerle(t, K(1, "One big") - 0.1, 0.5));
  const ok = (x: number, boy: number, p: number, renk: string) => (
    <g opacity={p > 0 ? 1 : 0}>
      <line x1={x} y1={560} x2={x} y2={560 + boy * p} stroke={renk} strokeWidth={34} strokeLinecap="round" />
      <polygon points={`${x - 42},${560 + boy * p} ${x + 42},${560 + boy * p} ${x},${560 + boy * p + 52}`} fill={renk} />
    </g>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F4EC" }}>
      <Kamera gorsel="tam/02" pencere={[-690 + 20 * z, 6 * z, 1920 - 30 * z]} sinirla={false}>
        <Etiket t={t} bas={K(1, "the avocado")} capa={[420, 420]} konum={[330, 150]} metin="AVOCADO" renk={RENK.yesil} />
        <Etiket t={t} bas={tRep} capa={[800, 440]} konum={[860, 130]} metin="BUTTER?" renk={RENK.altin} />
        <Etiket t={t} bas={tRep + 0.2} capa={[690, 660]} konum={[640, 940]} metin="SAUSAGE?" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 640, top: 0, bottom: 0, width: 110,
        background: `linear-gradient(to right, ${kagit(0)}, ${kagit(0.5)} 50%, ${kagit(0)})` }} />
      <Baslik t={t} bas={K(0, "earlier study")} metin="SAME FRUIT," x={80} y={240} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={tBig} metin="BIGGER DROP?" x={80} y={370} boyut={110} renk={RENK.koyuYesil} />
      <div style={{ opacity: sonme }}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {ok(230, 90, pA, RENK.gri)}
          {ok(500, 240, pB, RENK.koyuYesil)}
        </svg>
        <div style={{ position: "absolute", left: 90, top: 505, width: 280, textAlign: "center", opacity: pA, fontFamily: INTER,
          fontWeight: 800, fontSize: 26, color: RENK.gri }}>SIX-MONTH TRIAL</div>
        <div style={{ position: "absolute", left: 360, top: 505, width: 280, textAlign: "center", opacity: pB, fontFamily: INTER,
          fontWeight: 800, fontSize: 26, color: RENK.koyuYesil }}>EARLIER STUDY</div>
        <div style={{ position: "absolute", left: 90, top: 890, opacity: pA, fontFamily: INTER, fontWeight: 800, fontSize: 22,
          letterSpacing: 3, color: RENK.altin }}>ILLUSTRATIVE</div>
      </div>
      <Baslik t={t} bas={K(1, "difference")} metin="WHAT IT" x={80} y={600} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={tRep} metin="REPLACED" x={80} y={720} boyut={100} renk={RENK.altin} />
    </AbsoluteFill>
  );
};

export default S02;

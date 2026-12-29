// Sahne 31 — ~40 g/gün (~1,5 oz) en düşük risk; fazlası belirgin daha iyi değil (temsili eğri).
import React from "react";
import { Baslik, Hap, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "More was") - 0.2;
  const aG = eout(ilerle(t, gecis + 0.1, 0.5));
  const pE = eout(ilerle(t, gecis + 0.2, 1.4));
  const [sN, aN] = pop(t, K(1, "no reason"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 20, 1920], [30, 70, 1780])} />
      <Baslik t={t} bas={K(0, "sweet spot")} bitis={gecis} metin="THE SWEET SPOT" x={1420} y={200} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "that analysis")} bitis={gecis} metin="in that analysis" x={1420} y={255} boyut={32} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "40 grams")} bitis={gecis} vurgu="≈ 40 g" not="a day" x={1420} y={330} genislik={460} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "one and a half")} bitis={gecis} vurgu="1.5 OZ" not="a day, lowest risk seen" x={1420} y={575} genislik={460} boyut={120} />
      {t > gecis && (
        <div style={{ opacity: sol(t, 1e9) * aG }}>
          <Baslik t={t} bas={K(1, "not clearly better")} metin="NOT CLEARLY BETTER" x={1430} y={180} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <rect x={1040} y={260} width={800} height={500} rx={28} fill={RENK.kagitAcik} stroke={RENK.murekkep} strokeOpacity={0.25} strokeWidth={3} />
            <polyline points="1140,330 1140,680 1790,680" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
            <path d="M 1150 400 C 1240 470, 1330 580, 1440 585 C 1560 590, 1660 572, 1770 570" fill="none" stroke={RENK.yesil} strokeWidth={11}
              strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pE} />
            <line x1={1440} y1={680} x2={1440} y2={585} stroke={RENK.altin} strokeWidth={4} strokeDasharray="12 9" opacity={pE} />
            <circle cx={1440} cy={585} r={13} fill={RENK.altin} stroke="#fff" strokeWidth={4} opacity={pE} />
            <text x={1440} y={725} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>≈ 40 g</text>
            <text x={1790} y={725} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 26, fill: RENK.gri }}>cheese per day →</text>
            <text x={1105} y={505} textAnchor="middle" transform="rotate(-90 1105 505)" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, fill: RENK.gri }}>risk</text>
            <text x={1800} y={310} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
          </svg>
        </div>
      )}
      <div style={{ position: "absolute", left: 1440, top: 845, transform: `translate(-50%,-50%) scale(${sN})`, opacity: aN }}>
        <Hap metin="NO REASON TO KEEP SLICING" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S31;

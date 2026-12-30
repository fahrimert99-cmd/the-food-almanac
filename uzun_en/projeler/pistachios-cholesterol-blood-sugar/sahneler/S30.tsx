// Sahne 30 — yağ, protein, lif sindirimi yavaşlatabilir. Sağda başlık + şematik eğri.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKutu = K(0, "may explain");
  const aK = eout(ilerle(t, tKutu, 0.5));
  const p1 = eout(ilerle(t, tKutu + 0.2, 0.9));
  const p2 = eout(ilerle(t, K(0, "gentler"), 0.9));
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "starchy")} capa={[830, 810]} konum={[1070, 885]} metin="STARCHY MEAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "digested")} capa={[360, 400]} konum={[900, 330]} metin="DIGESTED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "absorbed")} capa={[720, 640]} konum={[980, 600]} metin="ABSORBED" renk={RENK.mercan} />
      </Kamera>
      <AdimAkisi t={t} x={1500} y={150} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "Fat"), metin: "FAT", renk: RENK.altin },
        { bas: K(0, "protein"), metin: "PROTEIN", renk: RENK.yesil },
        { bas: K(0, "fiber"), metin: "FIBER", renk: RENK.koyuYesil },
      ]} />
      <BaslikBlok t={t} bas={K(0, "slow")} satirlar={s.meta.baslik?.satirlar ?? []} x={1500} y={270} boyut={100} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: -34, opacity: aK }}>
        <rect x={1180} y={490} width={660} height={390} rx={26} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={3} />
        <polyline points="1240,560 1240,800 1800,800" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        <path d="M1242 790 C1310 780 1340 580 1420 578 C1500 578 1520 760 1790 780" fill="none" stroke={RENK.mercan} strokeWidth={8}
          strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p1} />
        <path d="M1242 790 C1340 780 1420 682 1540 680 C1660 678 1700 740 1790 752" fill="none" stroke={RENK.yesil} strokeWidth={8}
          strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p2} />
        <g style={{ fontFamily: INTER, fontWeight: 800 }}>
          <text x={1210} y={536} fontSize={26} fill={RENK.lacivert}>BLOOD SUGAR</text>
          <text x={1810} y={536} fontSize={22} fill="#6E6E78" textAnchor="end" letterSpacing={2}>ILLUSTRATIVE</text>
          <text x={1490} y={606} fontSize={26} fill={RENK.mercan} opacity={p1}>FASTER</text>
          <text x={1600} y={668} fontSize={26} fill={RENK.koyuYesil} opacity={p2}>GENTLER</text>
          <text x={1800} y={850} fontSize={26} fill={RENK.lacivert} textAnchor="end">time →</text>
        </g>
      </svg>
    </>
  );
};

export default S30;

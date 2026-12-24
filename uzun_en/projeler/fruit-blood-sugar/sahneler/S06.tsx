// Sahne 6 — insülin. Görseldeki organ pankreasa benzemiyor: örtülüp yerine pankreas çizimi konur.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const PANKREAS = "M 80 520 C 60 420 150 370 220 410 C 270 440 320 425 390 420 C 470 410 540 395 590 420 " +
  "C 625 440 610 485 565 495 C 500 505 450 520 385 530 C 320 540 300 560 260 600 C 190 670 95 630 80 520 Z";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s2, a2] = pop(t, K(1, "type 2 diabetes"), 0.5);
  const [s3, a3] = pop(t, K(1, "prediabetes"), 0.5);
  const [s4, a4] = pop(t, K(1, "less smoothly"), 0.5);
  const hap = (sc: number, al: number, y: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: 1540, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
      fontWeight: 800, fontSize: 36, letterSpacing: 2, color: RENK.murekkep }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <filter id="yama6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
            <clipPath id="pk"><path d={PANKREAS} /></clipPath>
          </defs>
          {/* organı ve ona yapışık noktaları ört */}
          <polygon filter="url(#yama6)" fill="#F8F5EA" points="30,60 450,60 540,170 592,330 616,470 620,640 620,930 30,950" />
          <path d={PANKREAS} fill="#E9CE8E" />
          <g clipPath="url(#pk)">
            {Array.from({ length: 150 }, (_, i) => {
              const x = 70 + random(`pk-x${i}`) * 550, y = 390 + random(`pk-y${i}`) * 270, r = 13 + random(`pk-r${i}`) * 12;
              return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#EFD9A2" : "#DDB976"} stroke="#8A6A3A" strokeWidth={1.6} />;
            })}
            <path d="M 150 540 C 260 490 400 470 580 445" fill="none" stroke="#8A6A3A" strokeWidth={7} strokeLinecap="round" />
          </g>
          <path d={PANKREAS} fill="none" stroke={RENK.murekkep} strokeWidth={5} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "pancreas")} capa={[240, 500]} konum={[290, 220]} metin="PANCREAS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "into your cells")} capa={[880, 320]} konum={[1070, 130]} metin="YOUR CELLS" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(0, "insulin")} kaynak={[520, 460]} hedef={[840, 390]} adet={26} aralik={0.11} kavis={-90}
          renk={RENK.yesil} tohum="s6" hedefYayilma={70} yayilma={60} />
      </Kamera>
      <Baslik t={t} bas={K(0, "insulin")} metin={s.meta.baslik?.satirlar[0] ?? "INSULIN"} x={1540} y={260} boyut={150} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "moves glucose")} metin={s.meta.baslik?.not ?? ""} x={1540} y={360} boyut={36} hiza="orta" genislik={640} />
      {hap(s2, a2, 530, "TYPE 2 DIABETES", RENK.mercan)}
      {hap(s3, a3, 640, "PREDIABETES", RENK.mercan)}
      <div style={{ position: "absolute", left: 1540, top: 770, transform: `translateX(-50%) scale(${s4})`, opacity: a4,
        fontFamily: ANTON, fontSize: 66, color: RENK.mercan, whiteSpace: "nowrap" }}>WORKS LESS SMOOTHLY</div>
    </>
  );
};

export default S06;

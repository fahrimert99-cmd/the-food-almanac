// Sahne 7 — gün aşırı açlık: bir gün serbest, ertesi gün çok az (tek küçük öğün).
import React from "react";
import { Baslik, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [s1, a1] = pop(t, K(1, "eat freely"), 0.5);
  const [s2, a2] = pop(t, K(1, "next day"), 0.5);
  const aTabak = eout(ilerle(t, K(1, "next day") - 0.1, 0.6));
  const [sk, ak] = pop(t, K(1, "very little"), 0.6);
  const [s3, a3] = pop(t, K(1, "single small meal"), 0.5);
  const bit = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1840])} />
      <Baslik t={t} bas={K(0, "alternate")} bitis={bit} metin="EVERY" x={1420} y={136} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "day fasting")} bitis={bit} metin="OTHER DAY" x={1420} y={238} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "much bigger")} metin="A BIGGER CHANGE" x={1420} y={136} boyut={92} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "daily life")} metin="TO DAILY LIFE" x={1420} y={238} boyut={92} hiza="orta" renk={RENK.lacivert} />
      {/* ikinci tabak: küçük bir kâse (çizim) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aTabak}>
          <ellipse cx={1428} cy={626} rx={240} ry={232} fill="#302822" opacity={0.1} />
          <circle cx={1420} cy={615} r={232} fill="#FBFAF5" stroke="#26211d" strokeWidth={6} />
          <circle cx={1420} cy={615} r={164} fill="none" stroke="#8d877f" strokeWidth={2.5} />
          <circle cx={1420} cy={615} r={156} fill="none" stroke="#b9b3a9" strokeWidth={6} strokeDasharray="2 7" />
        </g>
        <g transform={`translate(1420 615) scale(${sk})`} opacity={ak}>
          <circle r={86} fill="#E9E4D8" stroke="#26211d" strokeWidth={5} />
          <circle r={66} fill="#D99A45" stroke="#26211d" strokeWidth={3} />
          {[[-26, -18], [20, -28], [30, 16], [-10, 26], [2, -2]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={11} ry={7} fill="#5F7F3B" transform={`rotate(${i * 37} ${x} ${y})`} />
          ))}
          <path d="M -46 -22 Q -30 -48 2 -52" fill="none" stroke="#F6D9A0" strokeWidth={7} strokeLinecap="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 565, top: 160, transform: `translate(-50%,-50%) scale(${s1})`, opacity: a1 }}>
        <Hap metin="DAY 1 · EAT FREELY" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1420, top: 366, transform: `translate(-50%,-50%) scale(${s2})`, opacity: a2 }}>
        <Hap metin="DAY 2 · VERY LITTLE" renk={RENK.mercan} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1420, top: 892, transform: `translate(-50%,-50%) scale(${s3})`, opacity: a3 }}>
        <Hap metin="OFTEN ONE SMALL MEAL" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S07;

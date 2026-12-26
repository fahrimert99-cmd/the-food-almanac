// Sahne 20 — ikinci çubuk büyük ölçüde ilacı yansıtır; kiraz ilacın yerine geçmez.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIkinci = K(0, "second bar"), tIlac = K(1, "reflects the medicine"), tKiraz = K(2, "cherries");
  const tDegil = K(2, "not replace"), tYan = K(3, "alongside"), tPlan = K(3, "treatment plan");
  const aG = eout(ilerle(t, 0.15, 0.5));
  const vur = eout(ilerle(t, tIkinci, 0.5));
  const cubuk = [
    { x: 1190, h: 140, metin: "−35%", ad: "Cherries", renk: RENK.yesil, sol: 1 - 0.55 * vur },
    { x: 1560, h: 300, metin: "−75%", ad: "Cherries + allopurinol", renk: RENK.koyuYesil, sol: 1 },
  ];
  const aDegil = eout(ilerle(t, tDegil, 0.45)) * sol(t, tYan - 0.2);
  const [sy, ay] = pop(t, tYan, 0.5);
  const aPlan = eout(ilerle(t, tPlan, 0.5));
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={tIlac} metin="GOUT MEDICINE" capa={[640, 330]} konum={[870, 250]} renk={RENK.lacivert} />
        <Etiket t={t} bas={tKiraz} metin="CHERRIES" capa={[835, 780]} konum={[900, 560]} renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={s.meta.baslik?.satirlar ?? []} x={1470} y={170} boyut={92} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aG}>
          <line x1={1100} x2={1780} y1={720} y2={720} stroke={RENK.murekkep} strokeWidth={4} />
          {cubuk.map((c) => (
            <g key={c.ad} opacity={c.sol}>
              <rect x={c.x - 75} y={720 - c.h} width={150} height={c.h} rx={10} fill={c.renk} />
              <text x={c.x} y={720 - c.h - 16} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 56, fill: c.renk }}>{c.metin}</text>
              <text x={c.x} y={760} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.lacivert }}>{c.ad}</text>
            </g>
          ))}
        </g>
        <rect x={1470} y={336} width={180} height={390} rx={18} fill="none" stroke={RENK.altin} strokeWidth={7} strokeDasharray="16 10" opacity={vur} />
      </svg>
      <Ikon t={t} bas={tDegil} ad="carpi" x={1180} y={852} boyut={80} zemin={RENK.mercan} bitis={tYan - 0.2} />
      <div style={{ position: "absolute", left: 1240, top: 824, opacity: aDegil, whiteSpace: "nowrap", fontFamily: ANTON, fontSize: 46,
        color: RENK.mercan }}>NOT A REPLACEMENT</div>
      <div style={{ position: "absolute", left: 1440, top: 805, transform: `translateX(-50%) scale(${sy})`, opacity: ay, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>AT MOST: ALONGSIDE</div>
      <div style={{ position: "absolute", left: 1440, top: 888, transform: "translateX(-50%)", opacity: aPlan, whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 40, color: RENK.koyuYesil }}>A TREATMENT PLAN</div>
    </>
  );
};

export default S20;

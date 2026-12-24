// Sahne 28 — glisemik indeks: saf glikoz = 100, 55 ve altı düşük (sağda 0–100 ölçeği).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const X0 = 1220, X1 = 1820, Y = 620;
const x = (v: number) => X0 + ((X1 - X0) * v) / 100;

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["GLYCEMIC", "INDEX"];
  const aE = eout(ilerle(t, K(0, "ranks"), 0.6));
  const a100 = eout(ilerle(t, K(0, "100"), 0.5));
  const p55 = eout(ilerle(t, K(1, "55"), 0.7));
  const aL = eout(ilerle(t, K(1, "low"), 0.4));
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.lacivert };
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "pure glucose")} metin="PURE GLUCOSE = 100" capa={[370, 510]} konum={[310, 190]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "glycemic index")} satirlar={b} x={1520} y={230} boyut={120} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aE}>
          <line x1={X0} x2={X1} y1={Y} y2={Y} stroke={RENK.murekkep} strokeOpacity={0.25} strokeWidth={28} strokeLinecap="round" />
          <text x={X0} y={Y + 70} textAnchor="middle" style={yazi}>0</text>
        </g>
        {p55 > 0 && <line x1={X0} x2={X0 + (x(55) - X0) * p55} y1={Y} y2={Y} stroke={RENK.yesil} strokeWidth={28} strokeLinecap="round" />}
        <g opacity={a100}>
          <circle cx={X1} cy={Y} r={22} fill={RENK.altin} stroke="#fff" strokeWidth={5} />
          <text x={X1} y={Y + 70} textAnchor="middle" style={yazi}>100</text>
        </g>
        <g opacity={p55}>
          <line x1={x(55)} x2={x(55)} y1={Y - 34} y2={Y + 34} stroke={RENK.koyuYesil} strokeWidth={6} />
          <text x={x(55)} y={Y + 70} textAnchor="middle" style={yazi}>55</text>
        </g>
        <text x={x(27.5)} y={Y - 56} textAnchor="middle" opacity={aL} style={{ fontFamily: ANTON, fontSize: 80, fill: RENK.koyuYesil }}>LOW</text>
      </svg>
    </>
  );
};

export default S28;

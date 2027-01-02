// Sahne 18 — yazarların yorumu: "umut verici" ile "kesinleşmiş" arasında yarım kalan yol.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUmut = K(0, "promising"), tDikkat = K(1, "worth attention"), tDegil = K(2, "settled");
  const aYol = eout(ilerle(t, tUmut, 0.6));
  const pYol = eout(ilerle(t, tDikkat, 1.0));
  const [sS, aS] = pop(t, K(2, "isn't"), 0.5);
  const x0 = 1200, x1 = 1780, orta = x0 + (x1 - x0) * 0.5;
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[490, 590]} konum={[560, 300]} metin="WATERMELON" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tUmut} metin="PROMISING," x={1490} y={200} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "isn't")} metin="NOT SETTLED" x={1490} y={320} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Cip t={t} bas={K(0, "larger")} x={1330} y={430} metin="LARGER TRIALS" />
      <Cip t={t} bas={K(0, "longer")} x={1680} y={430} metin="LONGER TRIALS" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aYol}>
          <line x1={x0} y1={640} x2={x1} y2={640} stroke={RENK.murekkep} strokeOpacity={0.4} strokeWidth={6} strokeDasharray="14 12" />
          <line x1={x0} y1={640} x2={x0 + (orta - x0) * pYol} y2={640} stroke={RENK.altin} strokeWidth={14} strokeLinecap="round" />
          <circle cx={x0} cy={640} r={20} fill={RENK.altin} />
          <circle cx={x1} cy={640} r={24} fill={RENK.kagit} stroke={RENK.lacivert} strokeWidth={5} />
          {pYol > 0 && <circle cx={x0 + (orta - x0) * pYol} cy={640} r={22} fill={RENK.altin} stroke="#fff" strokeWidth={5} />}
        </g>
      </svg>
      <div style={{ position: "absolute", left: x0 - 70, top: 680, width: 140, textAlign: "center", opacity: aYol,
        fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>SIGNAL</div>
      <div style={{ position: "absolute", left: x1 - 90, top: 680, width: 180, textAlign: "center", opacity: aS, transform: `scale(${sS})`,
        fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>SETTLED</div>
      <div style={{ position: "absolute", left: orta - 220, top: 556, width: 440, textAlign: "center", opacity: pYol,
        fontFamily: ANTON, fontSize: 38, color: RENK.altin }}>WORTH ATTENTION</div>
      <div style={{ position: "absolute", left: orta, top: 740, width: x1 - orta, textAlign: "center", opacity: eout(ilerle(t, tDegil, 0.4)),
        fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.mercan }}>NOT THERE YET</div>
    </>
  );
};

export default S18;

// Sahne 26 — 154 pound örneği; bir kase günlük hedefin yaklaşık üçte biri.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tCup = K(1, "One cup"), tUc = K(1, "a third");
  const [sc, al] = pop(t, tCup, 0.5);
  const p = einout(ilerle(t, tUc, 0.9));
  const R = 100, C = 2 * Math.PI * R;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [30, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "cottage cheese")} capa={[470, 440]} renk={RENK.yesil} konum={[300, 90]} metin="COTTAGE CHEESE" />
      </Kamera>
      <Baslik t={t} bas={K(0, "154")} metin={b.satirlar[0]} x={1500} y={190} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "70")} vurgu={b.vurgu!} not={b.not} x={1500} y={290} boyut={130} genislik={560} />
      <div style={{ position: "absolute", left: 1220, top: 610, width: 600, opacity: al, transform: `scale(${sc})`, display: "flex",
        alignItems: "center", gap: 36 }}>
        <svg width={260} height={260} viewBox="-130 -130 260 260">
          <circle r={R} fill="none" stroke="#DCD5C4" strokeWidth={44} />
          <circle r={R} fill="none" stroke={RENK.yesil} strokeWidth={44} strokeDasharray={`${(C / 3) * p} ${C}`} transform="rotate(-90)" />
          <text textAnchor="middle" y={22} opacity={p} style={{ fontFamily: ANTON, fontSize: 64, fill: RENK.koyuYesil }}>≈ ⅓</text>
        </svg>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: RENK.lacivert }}>1 CUP<br />of the day’s<br />protein</div>
      </div>
    </>
  );
};

export default S26;

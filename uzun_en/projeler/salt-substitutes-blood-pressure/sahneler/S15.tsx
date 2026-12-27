// Sahne 15 — 1.000 kişide yılda inme: 34'e karşı 29 nokta.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t34 = K(0, "34"), t29 = K(0, "29"), tFark = K(1, "four or five");
  const aP = eout(ilerle(t, 0.3, 0.6));
  const pF = eout(ilerle(t, tFark, 0.5));
  // sütun başına 5'li sıra: her nokta = 1.000 kişide yılda 1 inme
  const sutun = (adet: number, x: number, bas: number, renk: string, vurgulu: boolean) =>
    Array.from({ length: adet }, (_, i) => {
      const a = eout(ilerle(t, bas + i * 0.025, 0.25));
      const cx = x + (i % 5) * 50, cy = 730 - Math.floor(i / 5) * 50;
      const fazla = vurgulu && i >= 29;
      return <circle key={i} cx={cx} cy={cy} r={19 * a} fill={fazla && pF > 0 ? RENK.altin : renk} />;
    });
  const sayi = (deger: string, ad: string, x: number, bas: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 762, width: 300, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 80, lineHeight: 1.1, color: renk }}>{deger}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{ad}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])} />
      <Panel a={aP} taraf="sag" genislik={900} opak={0.97} />
      <Baslik t={t} bas={K(0, "plain numbers")} metin="PER 1,000 PEOPLE" renk={RENK.lacivert} x={1480} y={150} boyut={72} hiza="orta" />
      <Baslik t={t} bas={K(0, "each year")} metin="strokes per year" x={1480} y={225} boyut={36} renk={RENK.gri} hiza="orta"
        font="inter" agirlik={700} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {sutun(34, 1240, t34, RENK.mercan, true)}
        {sutun(29, 1610, t29, RENK.koyuYesil, false)}
      </svg>
      {sayi("34", "regular salt", 1340, t34, RENK.mercan)}
      {sayi("29", "the blend", 1710, t29, RENK.koyuYesil)}
      <div style={{ position: "absolute", left: 1480, top: 270, transform: "translate(-50%, 0)", opacity: pF, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 22, padding: "8px 28px", fontFamily: ANTON,
        fontSize: 46, color: RENK.altin }}>4–5 FEWER, EVERY YEAR</div>
    </>
  );
};

export default S15;

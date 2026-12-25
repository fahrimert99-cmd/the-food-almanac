// Sahne 38 — porsiyon başına magnezyum: yatay çubuklar, her biri adı söylenince gelir.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const X = 620, W = 1000;

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const anlar = [
    [K(0, "pumpkin seeds"), K(0, "156")],
    [K(1, "chia"), K(1, "111")],
    [K(1, "almonds"), K(1, "80")],
    [K(1, "cooked spinach"), K(1, "78")],
    [K(1, "black beans"), K(1, "60")],
  ];
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 120, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={194} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 254, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: X - 4, top: 340, width: 5, height: 520, background: RENK.murekkep, opacity: a }} />
      {g.cubuklar.map((c, i) => {
        const [ad, sayi] = anlar[i];
        const pa = eout(ilerle(t, ad, 0.4)), p = eout(ilerle(t, sayi - 0.15, 0.8));
        const [sc, al] = pop(t, sayi, 0.45);
        const y = 352 + i * 104, w = (c.deger / 156) * W * p;
        const renk = i === 0 ? RENK.koyuYesil : RENK.yesil;
        return (
          <React.Fragment key={c.etiket}>
            <div style={{ position: "absolute", right: 1920 - X + 30, top: y + 14, opacity: pa, transform: `translateX(${(1 - pa) * -20}px)`,
              fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert, whiteSpace: "nowrap" }}>{c.etiket}</div>
            <div style={{ position: "absolute", left: X, top: y, width: w, height: 72, borderRadius: "0 12px 12px 0", background: renk }} />
            <div style={{ position: "absolute", left: X + w + 22, top: y - 6, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
              fontFamily: ANTON, fontSize: 60, lineHeight: "84px", color: renk, whiteSpace: "nowrap" }}>{c.metin} mg</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S38;

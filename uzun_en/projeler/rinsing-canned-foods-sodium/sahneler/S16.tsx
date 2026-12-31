// Sahne 16 — grafik: süzüp durulayınca giden sodyum; sonda fasulyeyle kıyas çizgisi.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const Y = 400, H = 400, MAKS = 46;

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), g = s.meta.grafik!;
  const sozler = ["corn", "peas", "green beans"];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i % 2 ? RENK.koyuYesil : RENK.yesil, bas: K(0, sozler[i]) }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const p = eout(ilerle(t, K(1, "what the beans"), 0.9));
  const yb = Y + H - (41 / MAKS) * H;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={960} y={170} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 232, textAlign: "center", opacity: eout(ilerle(t, K(0, "whole can"), 0.5)),
        fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0].bas} cubuklar={cubuklar} x={300} y={Y} w={1320} h={H} maks={MAKS} />
      {p > 0 && (
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={290} x2={290 + 1340 * p} y1={yb} y2={yb} stroke={RENK.mercan} strokeWidth={5} strokeDasharray="18 12" />
          </svg>
          <div style={{ position: "absolute", right: 300, top: yb - 66, opacity: p, fontFamily: ANTON, fontSize: 44, color: RENK.mercan }}>
            BEANS: ABOUT 41%
          </div>
        </>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 892, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S16;

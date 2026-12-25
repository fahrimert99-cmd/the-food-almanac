// Sahne 19 — göreli risk: 100 noktalık uydurma örnek.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKart = K(2, "made-up example");
  const tOn = K(2, "10 in 100");
  const tSekiz = K(2, "8 in 100");
  const a = eout(ilerle(t, tKart, 0.5));
  const pSekiz = eout(ilerle(t, tSekiz, 0.6));
  const [s10, a10] = pop(t, tOn + 0.2, 0.5);
  const [s8, a8] = pop(t, tSekiz, 0.5);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 20, 1820])}>
        <Etiket t={t} bas={K(0, "percentages")} bitis={tKart - 0.2} capa={[700, 560]} konum={[500, 220]} metin="PERCENTAGES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "relative")} satirlar={s.meta.baslik!.satirlar} x={1670} y={240} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 60, top: 130, width: 900, height: 800, opacity: a, transform: `translateY(${(1 - a) * 20}px)`,
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 30, boxShadow: "0 16px 40px rgba(48,40,34,0.22)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        {Array.from({ length: 100 }, (_, i) => {
          const c = i % 10, r = Math.floor(i / 10);
          const on = i >= 90; // alt sıra: 10 kişi
          const p = on ? eout(ilerle(t, tOn + (i - 90) * 0.05, 0.3)) : 0;
          const dusen = i >= 98;
          return (
            <g key={i}>
              <circle cx={240 + c * 60} cy={260 + r * 56} r={21} fill="#D9D2C3" />
              {on && <circle cx={240 + c * 60} cy={260 + r * 56} r={21 * p} fill={RENK.mercan} opacity={dusen ? 1 - pSekiz : 1} />}
              {dusen && <circle cx={240 + c * 60} cy={260 + r * 56} r={19} fill="none" stroke={RENK.mercan} strokeWidth={4} strokeDasharray="7 6" opacity={pSekiz} />}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 510, top: 160, transform: "translateX(-50%)", opacity: a, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: RENK.altin }}>MADE-UP EXAMPLE</div>
      <div style={{ position: "absolute", left: 510, top: 830, transform: `translate(-50%, 0) scale(${s10})`, opacity: a10 * (1 - pSekiz),
        fontFamily: ANTON, fontSize: 60, color: RENK.mercan, whiteSpace: "nowrap" }}>10 IN 100</div>
      <div style={{ position: "absolute", left: 510, top: 830, transform: `translate(-50%, 0) scale(${s8})`, opacity: a8,
        fontFamily: ANTON, fontSize: 60, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>ABOUT 8 IN 100</div>
      <VurguRozet t={t} bas={K(2, "18 percent")} vurgu="–18%" not="lower, relative" x={1670} y={520} genislik={360} />
    </>
  );
};

export default S19;

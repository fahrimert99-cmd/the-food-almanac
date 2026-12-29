// Sahne 6 — zaman kısıtlı beslenme: 24 saatlik halkada 8 saat yemek, 16 saat açlık.
import React from "react";
import { ANTON, Baslik, Hap, INTER, Kamera, RENK, SP, einout, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 1450, CY = 560, R = 215;
const nokta = (a: number, r = R): [number, number] => [CX + r * Math.sin(a), CY - r * Math.cos(a)];
const yay = (a0: number, a1: number) => {
  const [x0, y0] = nokta(a0), [x1, y1] = nokta(a1);
  return `M ${x0} ${y0} A ${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`;
};
const TUR = Math.PI * 2;

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aHalka = eout(ilerle(t, K(1, "set window") - 0.2, 0.6));
  const p8 = einout(ilerle(t, K(1, "eight"), 0.9));
  const p16 = einout(ilerle(t, K(1, "without food"), 1.3));
  const [s8, a8] = pop(t, K(1, "eight") + 0.3, 0.5);
  const [s16, a16] = pop(t, K(1, "sixteen"), 0.5);
  const [sw, aw] = pop(t, K(2, "Water"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1850])}>
        <div style={{ position: "absolute", left: 860, top: 0, width: 1060, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 130px, ${kagit(1)} 100%)` }} />
        {/* bozuk kadran yerine temiz kadran */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(497 323)">
            <circle r={207} fill="#F7F5EC" />
            {Array.from({ length: 60 }, (_, i) => {
              const a = (i * TUR) / 60, ic = i % 5 ? 192 : 184;
              return <line key={i} x1={Math.sin(a) * ic} y1={-Math.cos(a) * ic} x2={Math.sin(a) * 201} y2={-Math.cos(a) * 201} stroke="#302822" strokeWidth={i % 5 ? 2 : 5} />;
            })}
            {Array.from({ length: 12 }, (_, i) => {
              const n = i + 1, a = (n * TUR) / 12;
              return <text key={n} x={Math.sin(a) * 152} y={-Math.cos(a) * 152 + 15} textAnchor="middle"
                style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 44, fill: "#231d19" }}>{n}</text>;
            })}
            <line x1={0} y1={0} x2={-88} y2={-52} stroke="#231d19" strokeWidth={11} strokeLinecap="round" />
            <line x1={0} y1={0} x2={130} y2={-75} stroke="#231d19" strokeWidth={7} strokeLinecap="round" />
            <circle r={13} fill="#231d19" />
          </g>
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "time restricted")} metin="EATING WINDOW" x={CX} y={160} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "eating.")} metin="TIME-RESTRICTED EATING" x={CX} y={246} boyut={28} hiza="orta" font="inter" renk={RENK.altin} aralik={4} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aHalka}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#E4DECF" strokeWidth={70} />
          {Array.from({ length: 24 }, (_, i) => {
            const [x0, y0] = nokta((i * TUR) / 24, R - 52), [x1, y1] = nokta((i * TUR) / 24, R - 40);
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={RENK.murekkep} strokeWidth={3} opacity={0.5} />;
          })}
        </g>
        {p8 > 0 && <path d={yay(0, (TUR / 3) * p8)} fill="none" stroke={RENK.yesil} strokeWidth={70} />}
        {p16 > 0 && <path d={yay(TUR / 3, TUR / 3 + ((TUR * 2) / 3) * p16 - 0.001)} fill="none" stroke={RENK.lacivert} strokeWidth={70} />}
      </svg>
      <div style={{ position: "absolute", left: CX, top: CY, transform: `translate(-50%,-50%) scale(${s16})`, opacity: a16,
        textAlign: "center", fontFamily: ANTON, fontSize: 120, color: RENK.koyuYesil, lineHeight: 1.1 }}>16:8
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, color: RENK.lacivert, lineHeight: 1.3 }}>hours fasting<br />and eating</div>
      </div>
      <div style={{ position: "absolute", left: 1725, top: 360, transform: `translate(-50%,-50%) scale(${s8})`, opacity: a8 }}>
        <Hap metin="EAT · 8 H" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1160, top: 760, transform: `translate(-50%,-50%) scale(${s16})`, opacity: a16 }}>
        <Hap metin="FAST · 16 H" renk={RENK.lacivert} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: CX, top: 882, transform: `translate(-50%,-50%) scale(${sw})`, opacity: aw }}>
        <Hap metin="WATER IS STILL FINE" renk="#4A8DB7" boyut={34} />
      </div>
    </>
  );
};

export default S06;

// Sahne 29 — dört katılımcıdan yaklaşık biri bitirmedi; yalnızca bitirenler sayıldı.
import React from "react";
import { BaslikBlok, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sandalyelerin üstündeki kişi simgeleri (görsel koordinatı)
const KISILER = [410, 705, 995, 1285];

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAyril = K(1, "didn't finish");
  const tSay = K(1, "only those who finished");
  const pAyril = eout(ilerle(t, tAyril, 0.6));
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {KISILER.map((x, i) => {
            const [sc, al] = pop(t, K(1, "one in four") + i * 0.12, 0.45);
            const gitti = i === 3;
            const renk = gitti && pAyril > 0.3 ? "#B4ADA2" : RENK.koyuYesil;
            const say = !gitti ? eout(ilerle(t, tSay + i * 0.15, 0.4)) : 0;
            return (
              <g key={x} opacity={al} transform={`translate(${x} 245) scale(${sc})`}>
                <circle cx={0} cy={-55} r={24} fill={renk} />
                <path d="M -44 30 C -44 -20 -22 -28 0 -28 C 22 -28 44 -20 44 30 Z" fill={renk} />
                {gitti && <g opacity={pAyril} stroke={RENK.mercan} strokeWidth={11} strokeLinecap="round">
                  <line x1={-34} y1={-52} x2={34} y2={18} /><line x1={34} y1={-52} x2={-34} y2={18} /></g>}
                {say > 0 && <g opacity={say} transform="translate(46 -52)">
                  <circle r={24} fill={RENK.altin} /><g transform="translate(-16 -16)"><IkonYol ad="onay" boyut={32} renk="#fff" kalinlik={8} /></g></g>}
              </g>
            );
          })}
        </svg>
      </Kamera>
      <VurguRozet t={t} bas={K(1, "one in four")} vurgu="≈ 1 IN 4" not="didn't finish" x={1620} y={130} genislik={420} boyut={92} renk={RENK.mercan}
        bitis={K(2, "That can") - 0.2} />
      <BaslikBlok t={t} bas={K(0, "other cautions")} bitis={K(1, "About") - 0.1} satirlar={["OTHER CAUTIONS"]} x={960} y={150} boyut={96} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 884, transform: "translateX(-50%)", opacity: eout(ilerle(t, tSay, 0.5)),
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap" }}>ONLY FINISHERS IN MAIN RESULTS</div>
      <BaslikBlok t={t} bas={K(2, "look better")} satirlar={["CAN LOOK BETTER THAN IT IS"]} x={960} y={100} boyut={80} hiza="orta"
        renkler={[RENK.mercan]} />
    </>
  );
};

export default S29;

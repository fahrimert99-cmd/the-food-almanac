// Sahne 51 — özet: 40 yetişkin, günde iki elma, 8 hafta, LDL yaklaşık %4; birleşik çalışmalar daha temkinli.
import React from "react";
import { Baslik, Etiket, Hap, INTER, IkonYol, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

// takvimdeki 8 kare (görsel koordinatı): iki sıra x dört sütun
const KARELER: [number, number][] = [
  [1103, 376], [1242, 389], [1383, 402], [1525, 414], [1090, 481], [1228, 494], [1367, 508], [1510, 523],
];

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPooled = K(1, "Pooled studies");
  const tSure = K(0, "eight weeks");
  const a40 = eout(ilerle(t, K(0, "40 adults"), 0.5)) * sol(t, tPooled - 0.2);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* bozuk takvim yazıları ve imza kâğıt rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="yama51" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="2" /></filter></defs>
          <g filter="url(#yama51)">
            <polygon points="1052,248 1270,232 1400,240 1645,262 1638,336 1050,284" fill="#F2E8D3" />
            <ellipse cx={1116} cy={288} rx={22} ry={8} fill="#F2E8D3" />
            <ellipse cx={1526} cy={323} rx={22} ry={8} fill="#F2E8D3" />
            <ellipse cx={1030} cy={738} rx={42} ry={22} fill="#EFE2CB" />
          </g>
          {KARELER.map(([x, y], i) => {
            const [sc, al] = pop(t, tSure + i * 0.09, 0.4);
            return (
              <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`}>
                <polyline points="-24,2 -7,19 26,-18" fill="none" stroke={RENK.koyuYesil} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </svg>
        {t >= tSure && (
          <div style={{ position: "absolute", left: 1340, top: 285, transform: "translate(-50%,-50%) rotate(5deg)", opacity: eout(ilerle(t, tSure, 0.4)),
            fontFamily: INTER, fontWeight: 800, fontSize: 46, letterSpacing: 6, color: RENK.lacivert, whiteSpace: "nowrap" }}>8 WEEKS</div>
        )}
        <Etiket t={t} bas={K(0, "two apples")} capa={[500, 640]} konum={[340, 890]} metin="2 APPLES A DAY" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Am J Clin Nutr, 2020" />
      <div style={{ position: "absolute", left: 56, top: 130, opacity: a40 }}>
        <Hap metin="TRIAL · 40 ADULTS" renk={RENK.altin} boyut={30} />
      </div>
      <VurguRozet t={t} bas={K(0, "4 percent")} bitis={tPooled - 0.15} vurgu="≈ –4% LDL" not="vs. a comparison drink"
        x={700} y={76} genislik={450} boyut={82} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tPooled} metin="POOLED STUDIES" x={60} y={180} boyut={92} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "smaller")} metin="average effect may be smaller" x={64} y={245} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "less certain")} metin="and less certain" x={64} y={298} boyut={38} agirlik={800} renk={RENK.mercan} />
      {/* soru işareti: belirsizlik vurgusu */}
      {t >= K(1, "less certain") && (
        <div style={{ position: "absolute", left: 390, top: 294, opacity: eout(ilerle(t, K(1, "less certain"), 0.4)) }}>
          <IkonYol ad="soru" boyut={56} renk={RENK.mercan} />
        </div>
      )}
    </>
  );
};

export default S51;

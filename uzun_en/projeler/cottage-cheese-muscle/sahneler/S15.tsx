// Sahne 15 — tek gecelik ölçüm, aylar sonraki kazanım değil.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı, ortalanmış hap
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string }> = ({ t, bas, bitis = 1e9, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAy = K(1, "months later");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 24, 1820])}>
        {/* takvimdeki bozuk rakamları temiz bir yaprakla örter */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M1236 212 L1442 137 L1444 468 L1226 481 Z" fill="#F7F4EA" stroke="#3a322c" strokeWidth={4} />
          <path d="M1237 212 L1442 137 L1442 182 L1236 254 Z" fill={RENK.mercan} opacity={0.75} />
          {[0, 1, 2, 3].map((r) => (
            <line key={r} x1={1234 - r} y1={304 + r * 45 - r} x2={1442} y2={245 + r * 56} stroke="#6b5f55" strokeWidth={2} />
          ))}
          {[1, 2, 3, 4].map((c) => (
            <line key={c} x1={1236 + c * 41} y1={254 - c * 14} x2={1228 + c * 43} y2={481 - c * 2.6} stroke="#6b5f55" strokeWidth={2} />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const c = i % 4, r = Math.floor(i / 4);
            const a = eout(ilerle(t, tAy + i * 0.09, 0.3));
            const x = 1270 + c * 45, y = 290 + r * 50 - c * 10;
            return <path key={i} d={`M${x - 9} ${y} l7 8 l13 -17`} fill="none" stroke={RENK.koyuYesil} strokeWidth={5} opacity={a} />;
          })}
        </svg>
        <Etiket t={t} bas={K(1, "stairs")} bitis={8.3} capa={[860, 640]} konum={[1500, 760]} metin="STAIR CLIMB?" renk={RENK.altin} />
        <Etiket t={t} bas={tAy} bitis={8.3} capa={[1335, 470]} konum={[1500, 590]} metin="MONTHS LATER?" renk={RENK.altin} />
      </Kamera>
      <ZHap t={t} bas={K(1, "one night")} bitis={8.3} x={360} y={170} metin="MEASURED: ONE NIGHT" />
      <ZHap t={t} bas={K(1, "stronger legs")} bitis={8.3} x={360} y={260} metin="NOT LEG STRENGTH" />
      <AdimAkisi t={t} x={960} y={870} numarali={false} adimlar={[
        { bas: K(2, "overnight signal"), metin: "OVERNIGHT SIGNAL", renk: RENK.altin },
        { bas: K(2, "real gains"), metin: "REAL GAINS?", renk: RENK.mercan },
      ]} />
      {t >= K(3, "longer trials") - 0.1 && (
        <div style={{ position: "absolute", left: 1290, top: 560, width: 540, height: 150, borderRadius: 24, background: "#FCF8EC",
          border: `4px solid ${RENK.koyuYesil}`, opacity: eout(ilerle(t, K(3, "longer trials") - 0.1, 0.4)) }} />
      )}
      <Baslik t={t} bas={K(3, "longer trials")} metin="LONGER TRIALS" x={1560} y={636} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S15;

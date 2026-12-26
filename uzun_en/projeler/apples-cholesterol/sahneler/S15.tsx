// Sahne 15 — çapraz tasarım: iki dönem + ara, sonra "herkes kendisiyle" şeması.
import React from "react";
import { ANTON, AdimAkisi, Baslik, Etiket, Ikon, INTER, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKendi = c[2].bas - 0.1;
  const pOrtu = eout(ilerle(t, tKendi, 0.7));
  const [sR, aR] = pop(t, K(0, "random"), 0.5);
  const kutu = (bas: number, x: number, y: number, metin: string, renk: string, w = 440) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x - w / 2, top: y - 48, width: w, height: 96, display: "flex", alignItems: "center",
        justifyContent: "center", transform: `scale(${sc})`, opacity: al, background: "#FCF8EC", border: `4px solid ${renk}`,
        borderRadius: 24, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  const pOk = eout(ilerle(t, K(2, "compared with"), 0.7));
  const ortak = [
    { m: "AGE", bas: K(2, "age"), x: 560 }, { m: "GENES", bas: K(2, "genes"), x: 960 },
    { m: "EATING HABITS", bas: K(2, "usual eating"), x: 1360 },
  ];
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [80, 55, 1760])}>
        <Etiket t={t} bas={K(0, "four-week")} bitis={c[1].bas - 0.2} capa={[900, 560]} konum={[1640, 420]} metin="4-WEEK BREAK" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, c[1].bas - 0.1) }}>
        <AdimAkisi t={t} x={960} y={150} numarali={false} adimlar={[
          { bas: K(0, "break"), metin: "PERIOD 1", renk: RENK.yesil },
          { bas: K(0, "separated"), metin: "BREAK", renk: RENK.altin },
          { bas: K(0, "two periods"), metin: "PERIOD 2", renk: RENK.lacivert },
        ]} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 210, display: "flex", justifyContent: "center", opacity: aR }}>
          <div style={{ transform: `scale(${sR})`, background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "8px 30px",
            fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>ORDER ASSIGNED AT RANDOM</div>
        </div>
      </div>
      <Ortu a={0.93 * pOrtu} />
      <Baslik t={t} bas={K(1, "crossover")} metin="CROSSOVER DESIGN" x={960} y={150} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      {t >= tKendi && (
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {[[-1, RENK.yesil], [1, RENK.altin]].map(([y, r]) => (
              <path key={String(y)} d={`M 960 ${470 + Number(y) * 20} C 960 ${470 + Number(y) * 110}, 1010 ${470 + Number(y) * 110}, 1150 ${470 + Number(y) * 110}`}
                fill="none" stroke={String(r)} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pOk} />
            ))}
            <g opacity={eout(ilerle(t, K(2, "Each person"), 0.5))} fill={RENK.lacivert}>
              <circle cx={820} cy={425} r={44} />
              <path d="M 740 560 C 740 455, 900 455, 900 560 Z" />
            </g>
          </svg>
          {kutu(K(2, "compared with"), 1390, 360, "APPLE PERIOD", RENK.yesil)}
          {kutu(K(2, "themselves"), 1390, 580, "DRINK PERIOD", RENK.altin)}
          {kutu(K(2, "Each person"), 820, 620, "SAME PERSON", RENK.lacivert, 300)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", fontFamily: ANTON, fontSize: 40,
            letterSpacing: 3, color: RENK.altin, opacity: eout(ilerle(t, K(2, "removes"), 0.5)) }}>FEWER DIFFERENCES BETWEEN PEOPLE</div>
          {ortak.map((o) => (
            <React.Fragment key={o.m}>
              {kutu(o.bas, o.x, 820, o.m, RENK.lacivert, 340)}
              <Ikon t={t} bas={o.bas + 0.2} ad="onay" x={o.x + 165} y={772} boyut={60} />
            </React.Fragment>
          ))}
        </>
      )}
    </>
  );
};

export default S15;

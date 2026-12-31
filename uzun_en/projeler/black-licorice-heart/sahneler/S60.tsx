// Sahne 60 — glisirizin: potasyum ↓, tansiyon ↑; doz arttıkça yükseliş (temsili).
import React from "react";
import { AdimAkisi, ANTON, Baslik, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol }
  from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.45;
  const pPan = eout(ilerle(t, c[1].bas - 0.3, 0.6));
  const tDoz = K(1, "bigger doses");
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {/* Kadrandaki bozuk rakamları kâğıt halkayla kapat, temiz çentik çiz */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={1371} cy={576} r={93} fill="#F4F2EA" />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * Math.PI) / 18, r = i % 3 === 0 ? 72 : 80;
            return <line key={i} x1={1371 + Math.cos(a) * r} y1={576 + Math.sin(a) * r} x2={1371 + Math.cos(a) * 90}
              y2={576 + Math.sin(a) * 90} stroke="#33302C" strokeWidth={i % 3 === 0 ? 3.5 : 2} />;
          })}
          <line x1={1371} y1={576} x2={1322} y2={626} stroke="#33302C" strokeWidth={7} strokeLinecap="round" />
          <circle cx={1371} cy={576} r={11} fill="#8C8A86" stroke="#33302C" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(0, "black licorice")} bitis={cikis} capa={[470, 780]} konum={[300, 910]} metin="BLACK LICORICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood pressure")} bitis={cikis} capa={[1420, 800]} konum={[1450, 920]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
      </Kamera>
      {t < c[1].bas && (
        <div style={{ position: "absolute", inset: 0, opacity: sol(t, cikis) }}>
          <AdimAkisi t={t} x={960} y={170} boyut={36} numarali={false} adimlar={[
            { bas: K(0, "glycyrrhizin"), metin: "GLYCYRRHIZIN", renk: RENK.lacivert },
            { bas: K(0, "lower potassium"), metin: "POTASSIUM ↓", renk: RENK.altin },
            { bas: K(0, "raise blood"), metin: "BLOOD PRESSURE ↑", renk: RENK.mercan },
          ]} />
        </div>
      )}
      <Panel a={pPan} taraf="sag" genislik={1000} />
      <Baslik t={t} bas={K(1, "Studies")} metin="STUDIES IN PEOPLE" x={1420} y={240} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tDoz} metin="BIGGER DOSE, BIGGER RISE" x={1420} y={340} boyut={50} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1110} x2={1730} y1={800} y2={800} stroke={RENK.murekkep} strokeWidth={4}
          opacity={eout(ilerle(t, c[1].bas + 0.3, 0.5))} />
        {[120, 220, 330].map((h, i) => {
          const p = eout(ilerle(t, tDoz + i * 0.55, 0.8));
          return <rect key={i} x={1160 + i * 200} y={800 - h * p} width={120} height={h * p} rx={10}
            fill={[RENK.altin, "#C2703A", RENK.mercan][i]} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 1110, width: 620, top: 820, display: "flex", justifyContent: "space-between",
        opacity: eout(ilerle(t, tDoz, 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>
        <span>SMALLER DOSE</span><span>BIGGER DOSE</span>
      </div>
      <div style={{ position: "absolute", left: 1110, top: 420, opacity: eout(ilerle(t, tDoz, 0.5)), fontFamily: ANTON,
        fontSize: 26, letterSpacing: 2, color: RENK.gri }}>ILLUSTRATIVE · PRESSURE RISE</div>
    </>
  );
};

export default S60;

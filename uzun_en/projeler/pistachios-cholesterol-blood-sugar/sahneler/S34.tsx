// Sahne 34 — açlık şekeri yaklaşık 5 mg/dL düşük; insülin de düşük; denemeler uyuşmuyor.
import React from "react";
import { BaslikBlok, INTER, IkonYol, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// 8 deneme: dağınık noktalar (şematik, veri değil)
const DAGINIK = [1210, 1530, 1330, 1700, 1420, 1270, 1630, 1480];

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(0, "fasting insulin"), 0.5);
  const tUyus = K(1, "disagreed");
  const aK = eout(ilerle(t, K(1, "trials") - 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "Fasting")} satirlar={b?.satirlar ?? []} x={1430} y={150} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "5")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1430} y={335} genislik={420} boyut={120} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1430, top: 575, transform: `translateX(-50%) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`,
        borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1.5, color: RENK.lacivert }}>
        <span style={{ display: "flex", transform: "rotate(90deg)" }}><IkonYol ad="ok" boyut={36} renk={RENK.yesil} /></span>
        FASTING INSULIN LOWER
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aK }}>
        <rect x={1100} y={680} width={700} height={240} rx={26} fill="#FCF8EC" stroke={RENK.mercan} strokeWidth={4} />
        <text x={1450} y={732} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800 }} fontSize={32} letterSpacing={1.5} fill={RENK.mercan}>TRIALS DISAGREED</text>
        <line x1={1160} x2={1740} y1={810} y2={810} stroke={RENK.murekkep} strokeWidth={4} />
        {DAGINIK.map((x, i) => {
          const p = eout(ilerle(t, tUyus + i * 0.08, 0.8));
          return <circle key={i} cx={1450 + (x - 1450) * p} cy={810 + (i % 3 - 1) * 20 * p} r={14} fill={RENK.altin} stroke="#fff" strokeWidth={3} />;
        })}
        <text x={1450} y={890} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800 }} fontSize={22} letterSpacing={3} fill="#6E6E78">ILLUSTRATIVE</text>
      </svg>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S34;

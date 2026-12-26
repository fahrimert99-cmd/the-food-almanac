// Sahne 18 — porsiyon: ½ cup; üç fincan = 1-2-3 porsiyon; temsili "düşer, sonra düzleşir" çizgisi.
import React from "react";
import { BaslikBlok, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const FINCANLAR = [365, 650, 920];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tYarim = K(0, "half a cup"), tDus = K(1, "risk fell"), tUc = K(1, "three servings"), tGun = K(1, "over two days");
  const tFazla = K(2, "eating more");
  const aG = eout(ilerle(t, tDus - 0.2, 0.5));
  const p1 = eout(ilerle(t, tDus, tUc - tDus + 0.5));
  const p2 = eout(ilerle(t, tFazla, 0.9));
  const aGun = eout(ilerle(t, tGun, 0.5));
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {FINCANLAR.map((x, i) => {
          const [sc, al] = pop(t, tUc + i * 0.2, 0.45);
          return (
            <div key={x} style={{ position: "absolute", left: x - 36, top: 790, width: 72, height: 72, borderRadius: "50%", background: RENK.koyuYesil,
              border: `4px solid ${RENK.kagitAcik}`, boxSizing: "border-box", color: "#fff", transform: `scale(${sc})`, opacity: al,
              fontFamily: INTER, fontWeight: 800, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
          );
        })}
        <div style={{ position: "absolute", left: 650, top: 882, transform: "translateX(-50%)", opacity: aGun, whiteSpace: "nowrap",
          background: RENK.kagitAcik, borderRadius: 999, padding: "5px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
          letterSpacing: 2, color: RENK.lacivert }}>SERVINGS OVER TWO DAYS</div>
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={b?.satirlar ?? []} x={1500} y={160} boyut={92} hiza="orta" />
      {b?.vurgu && <VurguRozet t={t} bas={tYarim} vurgu={b.vurgu} not={b.not} x={1500} y={240} genislik={520} boyut={120} />}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aG}>
          <polyline points="1270,510 1270,830 1840,830" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
          <text x={1242} y={670} transform="rotate(-90 1242 670)" textAnchor="middle"
            style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>gout attack risk</text>
          <text x={1840} y={872} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>more servings →</text>
          <text x={1840} y={530} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </g>
        {p1 > 0 && (
          <path d="M 1290 570 C 1380 650, 1480 730, 1610 748" fill="none" stroke={RENK.yesil} strokeWidth={11} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
        )}
        {p2 > 0 && <line x1={1610} y1={748} x2={1610 + 210 * p2} y2={748} stroke={RENK.altin} strokeWidth={11} strokeLinecap="round" />}
      </svg>
      <Not t={t} bas={K(2, "added nothing")} metin="NO EXTRA GAIN" x={1715} y={682} boyut={28} hiza="orta" genislik={300} agirlik={800} />
    </>
  );
};

export default S18;

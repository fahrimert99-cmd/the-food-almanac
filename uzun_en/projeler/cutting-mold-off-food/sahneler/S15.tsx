// Sahne 15 — ölçülen bileşiklerin çoğu lekede ve hemen altında kaldı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKesit = K(0, "stayed put") - 0.1, tAlt = K(0, "directly below");
  const pK = eout(ilerle(t, tKesit, 0.6)), pS = eout(ilerle(t, tAlt, 0.9));
  const pH = eout(ilerle(t, K(1, "patch") - 0.1, 0.8));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={545} cy={485} rx={175} ry={155} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeDasharray="20 14" opacity={pH} />
        </svg>
        <Etiket t={t} bas={K(0, "moldy spot")} bitis={c[1].bas - 0.1} capa={[560, 440]} konum={[950, 190]} metin="IN THE SPOT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "much of the trouble")} capa={[660, 385]} konum={[950, 190]} metin="WHERE MUCH SITS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      {s.meta.baslik && <BaslikBlok t={t} bas={K(0, "most of")} satirlar={s.meta.baslik.satirlar} x={1540} y={220} boyut={104} hiza="orta" />}
      {/* temsili yan kesit: leke ve altındaki sütun */}
      {pK > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={pK}>
          <rect x={1270} y={530} width={560} height={330} rx={26} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={3} />
          <rect x={1310} y={620} width={480} height={160} rx={18} fill="#EBD7AE" stroke="#8A5A2E" strokeWidth={6} />
          <rect x={1470} y={623} width={160} height={154 * pS} fill={RENK.mercan} opacity={0.3} />
          <ellipse cx={1550} cy={618} rx={86} ry={22} fill="#7F9470" />
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={1485 + random(`s${i}x`) * 130} cy={634 + random(`s${i}y`) * 132} r={6} fill={RENK.mercan}
              opacity={pS > i / 30 ? 1 : 0} />
          ))}
          <text x={1550} y={582} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.lacivert }}>SIDE VIEW</text>
          <text x={1550} y={828} textAnchor="middle" opacity={pS} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.mercan }}>DIRECTLY BELOW</text>
          <text x={1812} y={852} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 18, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
    </>
  );
};

export default S15;

// Sahne 47 — az başla, yavaş artır (temsili basamak şeması).
import React from "react";
import { BaslikBlok, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const basla = K(1, "smaller amount");
  const artir = K(1, "gradual increase");
  const bas = [basla, artir, artir + 0.35, artir + 0.7];
  const aE = eout(ilerle(t, basla - 0.3, 0.5));
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])} />
      <BaslikBlok t={t} bas={K(0, "start low")} satirlar={b.satirlar} x={1480} y={190} boyut={108} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1190} x2={1780} y1={700} y2={700} stroke={RENK.murekkep} strokeWidth={4} opacity={aE} />
        {bas.map((b0, i) => {
          const h = (80 + i * 70) * eout(ilerle(t, b0, 0.6));
          return <rect key={i} x={1210 + i * 145} y={700 - h} width={110} height={h} rx={10} fill={i ? RENK.koyuYesil : RENK.yesil} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 1190, width: 590, top: 716, textAlign: "center", opacity: aE, fontFamily: INTER,
        fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.lacivert }}>FIRST DAYS → LATER · ILLUSTRATIVE</div>
      <Not t={t} bas={K(1, "adjust")} metin="Time for your gut to adjust" x={1485} y={790} hiza="orta" genislik={640} agirlik={800} />
      <Not t={t} bas={K(1, "less gas")} metin="May mean less gas and bloating" x={1485} y={850} hiza="orta" genislik={640} />
    </>
  );
};

export default S47;

// Sahne 14 — beş grubun listesi.
import React from "react";
import { Baslik, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" sinirla={false} pencere={kameraYolu(t, s.sure, [320, -40, 2180], [335, -20, 2140])}>
        {/* ağırlıktaki anlamsız yazı örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="rotate(8 1532 640)">
            <ellipse cx={1532} cy={640} rx={52} ry={90} fill="#C6C3B9" stroke="#3B3935" strokeWidth={4} />
            <ellipse cx={1532} cy={640} rx={38} ry={70} fill="none" stroke="#3B3935" strokeWidth={2} strokeOpacity={0.6} />
            {[-36, -18, 0, 18, 36].map((d) => (
              <line key={d} x1={1506} y1={652 + d} x2={1558} y2={628 + d} stroke="#3B3935" strokeWidth={1.5} strokeOpacity={0.3} />
            ))}
          </g>
        </svg>
        {/* görselin üst ve alt kenar izi yumuşatılır */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 90, background: `linear-gradient(to bottom, ${RENK.kagit}, ${kagit(0)})` }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1920, height: 90, background: `linear-gradient(to top, ${RENK.kagit}, ${kagit(0)})` }} />

      </Kamera>
      <Panel a={1} genislik={800} opak={0.98} />
      <Baslik t={t} bas={0.2} metin="FIVE GROUPS" x={1250} y={170} boyut={84} renk={RENK.lacivert} />
      <Liste t={t} x={1250} y={260} aralik={92} boyut={34} genislik={640} ogeler={[
        { bas: K(0, "carbohydrate"), metin: "CARBOHYDRATE DRINK", renk: RENK.gri },
        { bas: K(0, "collagen"), metin: "COLLAGEN", renk: RENK.altin },
        { bas: K(0, "whey"), metin: "WHEY", renk: RENK.koyuYesil },
        { bas: K(1, "light"), metin: "WHEY + LIGHT TRAINING", renk: RENK.yesil },
        { bas: K(1, "heavy"), metin: "WHEY + HEAVY TRAINING", renk: RENK.yesil },
      ]} />
      <div style={{ opacity: eout(ilerle(t, K(0, "20 grams"), 0.3)) }}>
        <VurguRozet t={t} bas={K(0, "20 grams")} vurgu="20 g × 2" not="protein, twice a day" x={1540} y={730} genislik={470} boyut={90} />
      </div>
    </>
  );
};

export default S14;

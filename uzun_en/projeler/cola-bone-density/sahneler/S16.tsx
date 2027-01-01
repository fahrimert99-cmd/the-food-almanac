// Sahne 16 — femur boynu: topun hemen altındaki kısa köprü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "short bridge"), 0.7));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1780])}>
        {/* boyun bölgesini saran kesikli halka */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={545} cy={665} rx={190} ry={62} fill={RENK.altin} fillOpacity={0.18 * a} stroke={RENK.mercan} strokeWidth={7}
            strokeDasharray="18 12" opacity={a} />
        </svg>
        <Etiket t={t} bas={K(0, "short bridge")} capa={[735, 665]} konum={[1180, 760]} metin="FEMORAL NECK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "ball")} capa={[800, 300]} konum={[1180, 190]} metin="BALL OF THE HIP JOINT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "neck")} satirlar={s.meta.baslik!.satirlar} x={1860} y={420} boyut={100} hiza="sag" />
      <Not t={t} bas={K(1, "many hip fractures")} metin="Many hip fractures happen here" x={1860} y={640} boyut={40} hiza="sag" agirlik={800} />
    </>
  );
};

export default S16;

// Sahne 17 — küçük ama düzenli düşüş: taş teknede damlalar.
import React from "react";
import { AdimAkisi, BaslikBlok, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDrop = K(1, "small steady drop");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 50, 1760])}>
        {/* akan su üzerinde düzenli damlalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {t > tDrop && [0, 1, 2].map((i) => {
            const u = ((t - tDrop) * 0.9 + i / 3) % 1;
            return <ellipse key={i} cx={967} cy={385 + 180 * u * u} rx={8} ry={13} fill="#7FB4B0" stroke={RENK.lacivert}
              strokeWidth={2.5} opacity={Math.sin(Math.PI * u)} />;
          })}
        </svg>
        <Etiket t={t} bas={tDrop} capa={[967, 500]} konum={[360, 350]} metin="SMALL, STEADY DROP" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "small")} bitis={K(1, "across") - 0.1} metin="SOUNDS SMALL?" x={960} y={150} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <AdimAkisi t={t} x={960} y={140} numarali={false} adimlar={[
        { bas: K(1, "thousands"), metin: "THOUSANDS OF HIGH-RISK PEOPLE", renk: RENK.lacivert },
        { bas: K(1, "several"), metin: "SEVERAL YEARS", renk: RENK.altin },
      ]} />
      <BaslikBlok t={t} bas={K(1, "real differences")} satirlar={["REAL", "DIFFERENCES", "IN STROKES"]} x={1870} y={300} boyut={62} hiza="sag" adim={0.5} />
    </>
  );
};

export default S17;

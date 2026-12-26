// Sahne 2 — püf noktası: berrak meyve suyunda fayda kaybolabilir.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOk = K(1, "into"), tKayip = K(1, "benefit");
  const p = einout(ilerle(t, tOk, 0.7));
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 40, 1790])}>
        <Etiket t={t} bas={K(1, "apple")} capa={[600, 700]} konum={[250, 620]} metin="WHOLE APPLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "clear juice")} capa={[1220, 440]} konum={[1640, 330]} metin="CLEAR JUICE" renk={RENK.mercan} />
        {p > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M 700 360 C 700 200, 820 150, 935 210" fill="none" stroke={RENK.altin} strokeWidth={10} strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
            <polygon points="958,228 910,222 938,184" fill={RENK.altin} opacity={eout(ilerle(t, tOk + 0.55, 0.2))} />
          </svg>
        )}
      </Kamera>
      <Ikon t={t} bas={K(0, "catch")} ad="uyari" x={280} y={190} boyut={110} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "catch")} metin="THE CATCH" x={280} y={330} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tKayip} metin="BENEFIT" x={1640} y={580} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "may be lost")} metin="MAY BE LOST" x={1640} y={690} boyut={76} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;

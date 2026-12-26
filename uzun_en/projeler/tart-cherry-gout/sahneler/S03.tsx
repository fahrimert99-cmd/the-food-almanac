// Sahne 3 — neyi denemeli, neyi bırakmamalı.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1 = K(0, "worth trying"), t2 = K(0, "keep taking");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 45, 1780])}>
        {/* ilaç kutusu kapağındaki sahte yazı boş kapakla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="1148,617 1247,634 1233,698 1134,677" fill="#F5F3EC" stroke="#F5F3EC" strokeWidth={8} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={t1} capa={[640, 640]} konum={[360, 300]} metin="WORTH TRYING" renk={RENK.yesil} />
        <Etiket t={t} bas={t2} capa={[1060, 750]} konum={[1020, 300]} metin="KEEP TAKING" renk={RENK.altin} />
      </Kamera>
      {/* başlık arkasında kâğıt zemin */}
      <div style={{ position: "absolute", left: 720, top: 40, width: 480, height: 120, borderRadius: 24, background: RENK.kagitAcik,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      <Baslik t={t} bas={K(0, "by the end")} metin="BY THE END" x={960} y={96} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={t1 + 0.2} ad="soru" x={360} y={215} boyut={76} />
      <Ikon t={t} bas={t2 + 0.2} ad="onay" x={1020} y={215} boyut={76} zemin={RENK.altin} />
    </>
  );
};

export default S03;

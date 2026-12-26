import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Madrid derlemesi: masa; doz rozeti sağ üstte
const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* terazi kolundan sarkan fazla çizgi ve manşetteki sahte yazı örtülür */}
          <path d="M1168 226 L1660 226 L1660 705 L1590 718 L1500 700 L1256 668 L1252 565 L1210 450 L1150 300 L1158 260 Z" fill="#F9F6ED" />
          <ellipse cx={1540} cy={787} rx={68} ry={29} transform="rotate(20 1540 787)" fill="#D9D7CA" />
        </svg>
        <Etiket t={t} bas={K(0, "high blood pressure")} capa={[1490, 850]} konum={[1640, 660]} metin="HIGH BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "caffeine")} capa={[690, 750]} konum={[300, 870]} metin="CAFFEINE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "in Madrid")} bitis={K(1, "200") - 0.3} metin="MADRID TEAM" x={1560} y={220} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "pooled trials")} bitis={K(1, "200") - 0.3} metin="POOLED TRIALS" x={1560} y={325} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "200")} vurgu="200–300 mg" not="of caffeine" x={1560} y={170} boyut={100} genislik={520} />
      <Baslik t={t} bas={K(1, "watched")} metin="THEN THEY WATCHED" x={1560} y={440} boyut={58} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S07;

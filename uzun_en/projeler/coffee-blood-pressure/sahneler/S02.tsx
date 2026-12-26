import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, einout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Fincan rafı: üstte uzun vadeli sonuç, sonda ayrı duran bardak
const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGrup = K(1, "One group");
  const p = einout(ilerle(t, K(1, "stands out") - 0.3, 0.8));
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {p > 0 && <ellipse cx={285} cy={535} rx={225} ry={245} fill="none" stroke={RENK.mercan} strokeWidth={8}
            strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />}
        </svg>
        <Etiket t={t} bas={K(0, "coffee drinkers")} bitis={tGrup - 0.2} capa={[1280, 600]} konum={[1350, 860]} metin="COFFEE DRINKERS" renk={RENK.altin} />
        <Etiket t={t} bas={tGrup} capa={[330, 330]} konum={[640, 230]} metin="ONE GROUP" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <div style={{ opacity: sol(t, tGrup - 0.2) }}>
        <Baslik t={t} bas={K(0, "over years")} metin="OVER YEARS" x={960} y={120} boyut={44} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
        <Baslik t={t} bas={K(0, "mostly")} metin="MOSTLY NO MORE HYPERTENSION" x={960} y={225} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      </div>
    </>
  );
};

export default S02;

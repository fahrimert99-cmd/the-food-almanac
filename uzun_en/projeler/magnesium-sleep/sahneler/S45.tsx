// Sahne 45 — etikette elementel magnezyum; bileşiğin ağırlığı değil.
import React from "react";
import { ANTON, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (bas: number) => eout(ilerle(t, bas, 0.5));
  const [sk, ak] = pop(t, K(0, "elemental") - 0.1, 0.55);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "label")} capa={[850, 555]} konum={[330, 420]} metin="CHECK THE LABEL" renk={RENK.altin} boyut={34} />
        <div style={{ position: "absolute", left: 820, top: 600, width: 290, textAlign: "center", opacity: gir(K(0, "elemental")),
          fontFamily: ANTON, fontSize: 46, lineHeight: 1.2, color: RENK.koyuYesil }}>ELEMENTAL<br />MAGNESIUM</div>
      </Kamera>
      {/* Şematik: bileşik içinde mineral payı (sayısız) */}
      <div style={{ position: "absolute", left: 1300, top: 190, width: 540, height: 660, opacity: ak, transform: `scale(${sk})`,
        background: "#FCF8EC", borderRadius: 30, border: `4px solid ${RENK.lacivert}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <svg width={532} height={652} style={{ position: "absolute", left: 0, top: 0, fontFamily: INTER, fontWeight: 800 }}>
          <circle cx={266} cy={300} r={210} fill="#E9E2D2" stroke={RENK.murekkep} strokeWidth={4} strokeDasharray="14 10" opacity={gir(K(0, "elemental"))} />
          <g opacity={gir(K(0, "actual"))}>
            <circle cx={266} cy={350} r={105} fill={RENK.yesil} />
            <text x={266} y={345} textAnchor="middle" fontSize={30} fill="#fff">ACTUAL</text>
            <text x={266} y={383} textAnchor="middle" fontSize={30} fill="#fff">MINERAL</text>
          </g>
          <text x={266} y={185} textAnchor="middle" fontSize={30} fill={RENK.lacivert} opacity={gir(K(0, "not"))}>WHOLE COMPOUND</text>
          <text x={266} y={56} textAnchor="middle" fontSize={32} fill={RENK.koyuYesil}>COUNT THE MINERAL</text>
          <text x={266} y={625} textAnchor="middle" fontSize={22} letterSpacing={3} fill={RENK.gri}>ILLUSTRATIVE</text>
        </svg>
      </div>
      <Ikon t={t} bas={K(0, "weight")} ad="carpi" x={1800} y={280} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S45;

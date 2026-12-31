import React from "react";
import { Etiket, INTER, Kamera, Liste, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 47: süzülen zenginleştirilmiş pirinçte demir ve folata güvenme
const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "don't count"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "enriched")} capa={[840, 470]} konum={[260, 190]} metin="ENRICHED RICE" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(0, "takes")} kaynak={[910, 520]} hedef={[330, 920]} adet={24} kavis={-60} boyut={7} tohum="s47" />
      </Kamera>
      <Liste t={t} x={60} y={370} aralik={96} boyut={42} isaret="nokta" genislik={340}
        ogeler={[{ bas: K(0, "iron"), metin: "Iron", renk: RENK.altin }, { bas: K(0, "folate"), metin: "Folate", renk: RENK.altin }]} />
      <div style={{ position: "absolute", left: 40, top: 780, width: 390, opacity: a, transform: `translateY(${(1 - a) * 14}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "18px 26px", fontFamily: INTER,
        fontWeight: 800, fontSize: 32, lineHeight: 1.25, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        Don’t count on drained rice for these
      </div>
    </>
  );
};

export default S47;

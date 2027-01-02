// Sahne 4 — kanal tanıtımı ve geçiş: yüksek ısıda ete ne olur?
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, MARKA, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "The Food Almanac") - 0.1, 0.55);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [110, 55, 1700])}>
        <Parcaciklar t={t} bas={K(1, "high heat")} kaynak={[960, 820]} hedef={[960, 420]} adet={26} aralik={0.07} yayilma={640} kavis={-40} renk="#F0A03C" />
        <Etiket t={t} bas={K(1, "meat")} capa={[1100, 480]} konum={[1580, 270]} metin="MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "high heat")} capa={[1060, 830]} konum={[1620, 900]} metin="HIGH HEAT" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, K(1, "Let's")),
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "18px 48px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 44, boxShadow: "0 10px 26px rgba(48,40,34,0.25)" }}>
        {MARKA.ad}
      </div>
      <BaslikBlok t={t} bas={K(1, "what actually")} satirlar={["WHAT ACTUALLY", "HAPPENS?"]} x={70} y={110} boyut={76} />
    </>
  );
};

export default S04;

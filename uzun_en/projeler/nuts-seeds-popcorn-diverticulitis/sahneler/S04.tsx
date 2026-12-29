// Sahne 4 — kanal tanıtımı ve "keseler aslında ne?".
import React from "react";
import { ANTON, Baslik, INTER, Ikon, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(0, "The Food"), 0.6);
  const cikis = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])} />
      {t < cikis + 0.4 && (
        <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%, -50%) scale(${sc})`,
          opacity: al * Math.max(0, Math.min(1, (cikis + 0.4 - t) / 0.4)), background: RENK.lacivert, color: "#fff", borderRadius: 999,
          padding: "14px 48px", fontFamily: ANTON, fontSize: 62, letterSpacing: 3, whiteSpace: "nowrap" }}>{MARKA.ad.toUpperCase()}</div>
      )}
      <Baslik t={t} bas={c[1].bas} metin="FIRST:" x={76} y={340} boyut={30} renk={RENK.altin} font="inter" aralik={8} />
      {["THOSE", "LITTLE", "POUCHES"].map((m, i) => (
        <Baslik key={m} t={t} bas={K(1, "little pouches") + i * 0.14} metin={m} x={70} y={450 + i * 112} boyut={88}
          renk={i === 2 ? RENK.koyuYesil : RENK.lacivert} />
      ))}
      <Ikon t={t} bas={K(1, "actually are")} ad="soru" x={1640} y={300} boyut={130} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 894, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 5, color: RENK.koyuYesil, opacity: pop(t, K(1, "actually"), 0.5)[1] }}>THE COLON</div>
    </>
  );
};

export default S04;

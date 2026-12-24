// Sahne 50 — et ve balık yemeyenler
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "little or no"), tDepo = K(0, "lower muscle"), tFark = K(0, "notice");
  const a = eout(ilerle(t, tDepo, 0.6)), dol = eout(ilerle(t, tDepo + 0.2, 1.0));
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <Baslik t={t} bas={tAz} metin="LITTLE OR NO MEAT OR FISH" x={960} y={115} boyut={88} hiza="orta" renk={RENK.lacivert} />
      {/* şematik depo göstergesi: sayı yok */}
      <div style={{ position: "absolute", left: 80, top: 370, width: 300, opacity: a, textAlign: "center", fontFamily: INTER,
        fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 30, lineHeight: 1.25 }}>LOWER<br />MUSCLE STORES</div>
        <div style={{ margin: "18px auto", width: 120, height: 300, border: `5px solid ${RENK.lacivert}`, borderRadius: 24,
          position: "relative", overflow: "hidden", background: "#FCF8EC" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 105 * dol, background: RENK.altin }} />
        </div>
        <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      </div>
      <Baslik t={t} bas={tFark} metin="MAY NOTICE MORE" x={960} y={225} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;

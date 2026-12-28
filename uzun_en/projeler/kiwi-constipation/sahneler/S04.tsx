// Sahne 4 — kanal tanıtımı + kabızlık tanımına giriş
import React from "react";
import { Baslik, Etiket, INTER, Kamera, MARKA, SP, RENK, kameraYolu, kelimeZamani, eout, ilerle, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKart = c[1].bas + 0.1, tCok = K(1, "more than");
  const aM = eout(ilerle(t, K(0, "The Food") - 0.1, 0.5)) * sol(t, c[1].bas - 0.1);
  const aK = eout(ilerle(t, tKart, 0.5));
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [130, 70, 1660], [200, 100, 1540])}>
        <Etiket t={t} bas={K(1, "Let's start")} capa={[880, 650]} konum={[420, 760]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 90, transform: "translateX(-50%)", opacity: aM, background: RENK.lacivert,
        color: "#fff", borderRadius: 24, padding: "24px 56px", whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800,
        fontSize: 60, letterSpacing: 6 }}>{MARKA.filigran}</div>
      <div style={{ position: "absolute", left: 360, top: 56, width: 1200, height: 320, opacity: 0.96 * aK, background: RENK.kagitAcik,
        borderRadius: 30, boxShadow: "0 14px 34px rgba(48,40,34,0.28)" }} />
      <Baslik t={t} bas={K(1, "what counts")} metin="WHAT COUNTS AS" x={960} y={128} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "constipation")} metin="CONSTIPATION?" x={960} y={228} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 308, textAlign: "center", opacity: eout(ilerle(t, tCok, 0.4)),
        fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.mercan }}>More than skipping a day</div>
    </>
  );
};

export const ayar = { filigran: false };

export default S04;

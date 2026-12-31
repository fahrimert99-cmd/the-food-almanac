// Sahne 29 — terazi: güçlü bir ilişki, ama nedensellik kanıtı değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRisk = K(0, "risk"), tKat = K(0, "four and a half"), tBuyuk = K(1, "large difference"), tYok = K(1, "cannot"), tPl = K(1, "plastic");
  const [sc, al] = pop(t, tYok, 0.55);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1820])}>
        <Etiket t={t} bas={tRisk} capa={[285, 585]} konum={[220, 150]} metin="HEART EVENTS" renk={RENK.mercan} />
        <Etiket t={t} bas={tBuyuk} capa={[890, 655]} konum={[930, 150]} metin="PLASTIC" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={tKat} vurgu="≈ 4.5×" not="higher risk, after adjustment" x={1470} y={130} genislik={520} boyut={140} />
      <BaslikBlok t={t} bas={tYok - 0.1} satirlar={s.meta.baslik!.satirlar} x={1470} y={520} boyut={124} hiza="orta" />
      <div style={{ position: "absolute", left: 1470, top: 820, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
        borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>
        PLASTIC → EVENTS
      </div>
      <Ikon t={t} bas={tPl + 0.2} ad="soru" x={1720} y={820} boyut={80} zemin={RENK.mercan} />
    </>
  );
};

export default S29;

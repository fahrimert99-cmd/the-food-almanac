// Sahne 32 — sınırlar: tek deneme, bakımevindeki kırılgan kişiler.
import React from "react";
import { BaslikBlok, Etiket, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aL = eout(ilerle(t, K(0, "limits"), 0.5));
  const [s1, a1] = pop(t, K(1, "frail people"), 0.5);
  const [s2, a2] = pop(t, K(2, "does not show"), 0.5);
  const a3 = eout(ilerle(t, K(2, "well fed"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 34, 1810])}>
        <Etiket t={t} bas={K(2, "extra milk")} capa={[930, 420]} konum={[980, 170]} metin="EXTRA MILK?" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1520, top: 135, transform: "translateX(-50%)", opacity: aL, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 7, color: RENK.altin }}>KEEP THE LIMITS IN MIND</div>
      <BaslikBlok t={t} bas={K(1, "one trial")} satirlar={["ONE TRIAL,", "ONE GROUP"]} x={1520} y={260} boyut={106} hiza="orta" />
      <div style={{ position: "absolute", left: 1520, top: 500, transform: `translate(-50%,0) scale(${s1})`, opacity: a1, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
        FRAIL, LIVING IN CARE
      </div>
      <div style={{ position: "absolute", left: 1520, top: 630, width: 600, transform: `translate(-50%,0) scale(${s2})`, opacity: a2, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "18px 10px 22px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", fontFamily: INTER, fontWeight: 800, fontSize: 36,
          color: RENK.mercan }}><IkonYol ad="carpi" boyut={38} renk={RENK.mercan} />NOT SHOWN</div>
        <div style={{ marginTop: 12, opacity: a3, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>Well fed, 65, living at home</div>
      </div>
    </>
  );
};

export default S32;

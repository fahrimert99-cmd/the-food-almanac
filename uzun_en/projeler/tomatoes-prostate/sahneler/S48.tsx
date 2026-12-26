// Sahne 48 — potasyum ve böbrek hastalığı: kâsede etiket, sağda soru kartı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "dialysis"), 0.5);
  const tAsk = K(1, "ask your");
  const p = eout(ilerle(t, tAsk, 0.6));
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1800])}>
        <Etiket t={t} bas={K(0, "potassium")} capa={[470, 560]} konum={[520, 250]} metin="SOURCE OF POTASSIUM" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "kidney")} satirlar={s.meta.baslik?.satirlar ?? []} x={1110} y={250} boyut={108} />
      <Not t={t} bas={K(1, "kidney") + 0.35} metin={s.meta.baslik?.not ?? ""} x={1116} y={335} boyut={36} renk={RENK.gri} />
      <div style={{ position: "absolute", left: 1116, top: 430, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 2, whiteSpace: "nowrap" }}>ESPECIALLY ON DIALYSIS</div>
      {p > 0 && (
        <div style={{ position: "absolute", left: 1116, top: 570, width: 700, height: 250, opacity: p, transform: `translateY(${(1 - p) * 20}px)`,
          background: RENK.kagitAcik, border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }} />
      )}
      <Ikon t={t} bas={tAsk} ad="soru" x={1204} y={695} boyut={100} zemin={RENK.koyuYesil} />
      <Not t={t} bas={tAsk} metin="Ask your care team" x={1290} y={625} boyut={44} agirlik={800} />
      <Not t={t} bas={K(1, "how much")} metin="How much fits your plan?" x={1290} y={710} boyut={36} />
    </>
  );
};

export default S48;

// Sahne 13 — zorunlu ifade ve küçük yazı.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "no nitrate"), 0.5);
  const pk = eout(ilerle(t, K(1, "small print"), 0.5));
  const pi = eout(ilerle(t, K(1, "except"), 0.5));
  const pc = eout(ilerle(t, K(1, "celery"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 30, 1900], [30, 70, 1790])} />
      <BaslikBlok t={t} bas={K(0, "The rules")} satirlar={s.meta.baslik!.satirlar} x={1475} y={180} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 1475, top: 415, width: 720, padding: "34px 30px 40px", textAlign: "center", opacity: al,
        transform: `translate(-50%, 0) scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26,
        boxShadow: "0 12px 30px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 72, lineHeight: 1.2, color: RENK.lacivert }}>NO NITRATE OR<br />NITRITE ADDED*</div>
        <div style={{ height: 3, background: RENK.altin, margin: "26px 60px", opacity: pk }} />
        <div style={{ minHeight: 100, fontFamily: INTER, fontWeight: 600, fontSize: 32, lineHeight: 1.5, color: RENK.murekkep, opacity: pi }}>
          *Except what occurs naturally in<br />ingredients like{" "}
          <span style={{ fontWeight: 800, background: `linear-gradient(to right, rgba(184,134,43,0.4) ${pc * 100}%, transparent ${pc * 100}%)` }}>celery powder</span>
        </div>
      </div>
    </>
  );
};

export default S13;

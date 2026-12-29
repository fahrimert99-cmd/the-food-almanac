// Sahne 42 — 911: acil belirtiler söylendikçe listelenir.
import React from "react";
import { Baslik, INTER, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "Do not wait"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])} />
      <Baslik t={t} bas={0.15} metin={b.satirlar[0]} x={1440} y={172} boyut={110} renk={RENK.mercan} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "911")} vurgu={`CALL ${b.vurgu}`} x={1440} y={255} renk={RENK.mercan} genislik={520} boyut={110} />
      <Liste t={t} x={1130} y={455} aralik={86} boyut={36} isaret="nokta" genislik={750} ogeler={[
        { bas: K(0, "heavy"), metin: "HEAVY BLEEDING", renk: RENK.mercan },
        { bas: K(0, "fainting"), metin: "FAINTING", renk: RENK.mercan },
        { bas: K(0, "confusion"), metin: "CONFUSION", renk: RENK.mercan },
        { bas: K(0, "trouble"), metin: "TROUBLE BREATHING", renk: RENK.mercan },
        { bas: K(0, "severe"), metin: "SEVERE PAIN + SWOLLEN BELLY OR VOMITING", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 640, top: 865, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 40, letterSpacing: 3, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.28)" }}>DO NOT WAIT</div>
    </>
  );
};

export default S42;

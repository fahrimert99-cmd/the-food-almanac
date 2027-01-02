// Sahne 28 — Teflon gribi: dumanı solumak ve belirtiler.
import React from "react";
import { Baslik, Hap, Ikon, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDuman = K(0, "fumes"), tPoly = K(0, "polymer"), tTef = K(0, "Teflon");
  const kelimeler = [["Chills", "Chills"], ["fever", "Fever"], ["headache", "Headache"], ["body aches", "Body aches"], ["chest", "Chest tightness (sometimes)"]];
  const tSaat = K(1, "usually");
  const [sp, ap] = pop(t, tPoly, 0.5);
  const [sd, ad] = pop(t, tDuman, 0.5);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])} />
      <div style={{ position: "absolute", left: 1450, top: 130, transform: `translate(-50%, 0) scale(${sd})`, opacity: ad * sol(t, tPoly - 0.1) }}>
        <Hap metin="BREATHING THE FUMES" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1450, top: 130, transform: `translate(-50%, 0) scale(${sp})`, opacity: ap }}>
        <Hap metin="POLYMER FUME FEVER" renk={RENK.mercan} boyut={32} />
      </div>
      <Baslik t={t} bas={tTef} metin={s.meta.baslik?.satirlar[0] ?? "TEFLON FLU"} x={1450} y={290} boyut={136} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1200} y={400} aralik={80} boyut={38} isaret="nokta" genislik={680}
        ogeler={kelimeler.map(([k, m]) => ({ bas: K(1, k), metin: m, renk: RENK.mercan }))} />
      <Ikon t={t} bas={tSaat} ad="saat" x={1150} y={868} boyut={76} zemin={RENK.lacivert} />
      <Not t={t} bas={tSaat} metin={s.meta.baslik?.not ?? "symptoms usually start within hours"} x={1205} y={847} boyut={32} agirlik={800} />
    </>
  );
};

export default S28;

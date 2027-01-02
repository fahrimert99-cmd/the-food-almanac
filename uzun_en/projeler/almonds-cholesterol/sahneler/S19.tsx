// Sahne 19 — takas: bir dönem badem, öbür dönem muzlu muffin.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "similar"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "whole unsalted")} capa={[350, 450]} konum={[360, 250]} metin="WHOLE, UNSALTED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "banana muffin")} capa={[800, 610]} konum={[900, 330]} metin="BANANA MUFFIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "butter")} capa={[745, 525]} konum={[1080, 720]} metin="A LITTLE BUTTER" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "daily snack")} satirlar={b.satirlar} x={1460} y={210} boyut={124} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "one and a half")} vurgu={b.vurgu!} not={b.not} x={1460} y={455} genislik={520} boyut={140} />
      <div style={{ position: "absolute", left: 1460, top: 780, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 36px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2 }}>SIMILAR CALORIES</div>
    </>
  );
};

export default S19;

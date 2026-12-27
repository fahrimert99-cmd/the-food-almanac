// Sahne 52 — osteoporozda yemek tedavinin yerini tutmaz; ilaca devam.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc2, al2] = pop(t, K(1, "unless"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "osteoporosis")} capa={[950, 500]} konum={[940, 130]} metin="OSTEOPOROSIS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "food")} bitis={K(1, "Keep") - 0.1} capa={[1340, 560]} konum={[1660, 480]} metin="FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "prescribed medicine")} capa={[580, 500]} konum={[270, 330]} metin="PRESCRIBED MEDICINE" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "food does not")} bitis={K(1, "Keep") - 0.1} metin="FOOD IS NOT" x={1860} y={170} boyut={84} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(0, "replace")} bitis={K(1, "Keep") - 0.1} metin="A TREATMENT SWAP" x={1860} y={270} boyut={84} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "Keep taking")} metin="KEEP TAKING IT" x={1860} y={170} boyut={96} renk={RENK.koyuYesil} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 240, transform: `scale(${sc2})`, opacity: al2, transformOrigin: "100% 50%",
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>UNLESS YOUR DOCTOR CHANGES IT</div>
    </>
  );
};

export default S52;

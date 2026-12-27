// Sahne 52 — 3. alışkanlık: porsiyon (üçte bir – yarım).
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, pop, INTER, ANTON, VurguRozet } from "../kutuphane";

// Temsili meyve dilimi: dolu oran = porsiyon
const Daire: React.FC<{ t: number; bas: number; x: number; y: number; oran: number; ad: string }> = ({ t, bas, x, y, oran, ad }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const p = eout(ilerle(t, bas + 0.1, 0.8)) * oran;
  const r = 100, c = 2 * Math.PI * (r / 2);
  return (
    <div style={{ position: "absolute", left: x - 130, top: y, width: 260, opacity: al, transform: `scale(${sc})`, textAlign: "center" }}>
      <svg width={220} height={220} viewBox="-110 -110 220 220">
        <circle r={r} fill="#FCF8EC" stroke={RENK.koyuYesil} strokeWidth={6} />
        <circle r={r / 2} fill="none" stroke={RENK.yesil} strokeWidth={r} strokeDasharray={`${c * p} ${c}`} transform="rotate(-90)" />
        <circle r={r} fill="none" stroke={RENK.koyuYesil} strokeWidth={6} />
      </svg>
      <div style={{ fontFamily: ANTON, fontSize: 56, color: RENK.lacivert }}>{ad}</div>
    </div>
  );
};

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(3, "A third") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(2, "whole fruit")} bitis={degis} capa={[560, 500]} konum={[1180, 420]} metin="NOT A WHOLE FRUIT DAILY" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Keep")} bitis={degis} satirlar={["KEEP IT", "SENSIBLE"]} x={1860} y={200} boyut={96} hiza="sag" />
      <Baslik t={t} bas={K(3, "A third")} metin="ONE THIRD" x={1860} y={200} boyut={96} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(3, "a half")} metin="TO ONE HALF" x={1860} y={308} boyut={96} hiza="sag" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "Three")} vurgu="3" x={1100} y={140} genislik={170} />
      <Daire t={t} bas={K(3, "A third")} x={1290} y={450} oran={1 / 3} ad="1/3" />
      <Daire t={t} bas={K(3, "a half")} x={1670} y={450} oran={1 / 2} ad="1/2" />
      <Not t={t} bas={K(3, "calories")} metin="Fits your calories" x={1480} y={800} hiza="orta" genislik={700} boyut={40} agirlik={800} />
      <Not t={t} bas={K(3, "potassium")} metin="and your potassium budget" x={1480} y={858} hiza="orta" genislik={700} boyut={40} agirlik={800} />
    </>
  );
};

export default S52;

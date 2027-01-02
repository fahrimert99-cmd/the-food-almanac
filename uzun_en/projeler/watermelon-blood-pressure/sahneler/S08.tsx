// Sahne 8 — dar ve geniş damar benzetmesi; kuram insanda sınanmalı.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

/** Yaylanarak beliren hap; x,y = merkez. */
const Pop: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string; boyut?: number }> = ({
  t, bas, metin, x, y, renk, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        {/* sağ yarıdaki ton farkı (dikiş) yumuşatılır */}
        <div style={{ position: "absolute", left: 1149, top: 0, width: 460, height: 1080,
          background: "linear-gradient(to right, rgba(249,250,237,1), rgba(249,250,237,0))" }} />
        {/* üstteki fazladan hortum görselin kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 110, top: 292, width: 930, height: 130, background: "#F9FAEC",
          boxShadow: "0 0 14px 10px #F9FAEC" }} />
        <Etiket t={t} bas={K(0, "vessels relax")} capa={[820, 490]} konum={[1160, 430]} metin="BEFORE" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "widen")} capa={[860, 730]} konum={[1160, 850]} metin="RELAXED" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "widen")} satirlar={s.meta.baslik!.satirlar} x={1840} y={220} boyut={124} hiza="sag" />
      <Pop t={t} bas={K(0, "can ease")} metin="PRESSURE CAN EASE ↓" x={1570} y={550} renk={RENK.yesil} boyut={32} />
      <AdimAkisi t={t} x={1560} y={710} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "theory"), metin: "THEORY", renk: RENK.altin },
        { bas: K(2, "tested"), metin: "TEST IN PEOPLE", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S08;

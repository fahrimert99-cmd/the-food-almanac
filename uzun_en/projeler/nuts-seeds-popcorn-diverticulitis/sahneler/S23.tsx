// Sahne 23 — araştırmacıların sonucu: iki tabela aynı yönü gösteriyor.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tabela = (bas: number, metin: string, x: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 280, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={38} />
      </div>
    );
  };
  return (
    <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 10, 1830])}>
      <BaslikBlok t={t} bas={K(0, "refute")} bitis={c[1].bas - 0.2} satirlar={["OLD BELIEF", "REFUTED"]} x={40} y={380} boyut={66} />
      <Etiket t={t} bas={K(0, "small particles")} capa={[670, 775]} konum={[230, 640]} metin="NUTS" renk={RENK.altin} />
      <Etiket t={t} bas={K(0, "particles")} capa={[1255, 740]} konum={[1700, 640]} metin="POPCORN" renk={RENK.altin} />
      {tabela(K(1, "men"), "MEN", 650, RENK.koyuYesil)}
      {tabela(K(1, "women"), "WOMEN", 1255, RENK.koyuYesil)}
      <BaslikBlok t={t} bas={K(1, "same way")} satirlar={["SAME", "WAY"]} x={1710} y={380} boyut={80} hiza="orta" />
    </Kamera>
  );
};

export default S23;

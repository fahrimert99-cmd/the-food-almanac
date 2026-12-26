// Sahne 30 — kola bağlantısı: etiketler, "kafein tek başına açıklamaz", bütün içecek.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "It also");
  const kafein = K(1, "caffeine alone");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <Etiket t={t} bas={K(0, "cola drinks")} capa={[540, 520]} konum={[260, 360]} metin="COLA" renk={RENK.mercan} bitis={son} />
        <Etiket t={t} bas={K(1, "caffeine")} capa={[1150, 690]} konum={[980, 460]} metin="CAFFEINE" renk={RENK.altin} bitis={son} />
        <Etiket t={t} bas={K(2, "whole drink")} capa={[720, 520]} konum={[1080, 440]} metin="THE WHOLE DRINK" renk={RENK.yesil} />
      </Kamera>
      {[{ m: "SUGARED", bas: K(0, "sugared"), y: 470 }, { m: "DIET", bas: K(0, "diet"), y: 550 }].map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.m} style={{ position: "absolute", left: 140, top: h.y, opacity: al * sol(t, son), transform: `scale(${sc})` }}>
            <Hap metin={h.m} renk={RENK.mercan} />
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(0, "linked")} satirlar={["HIGHER RISK", "IN THAT STUDY"]} x={1840} y={210} boyut={80} hiza="sag"
        renkler={[RENK.mercan, RENK.lacivert]} bitis={kafein - 0.3} />
      <Baslik t={t} bas={kafein} metin="NOT CAFFEINE ALONE?" x={1840} y={210} boyut={68} hiza="sag" renk={RENK.koyuYesil} bitis={son - 0.1} />
      <Ikon t={t} bas={K(1, "may not")} ad="soru" x={1780} y={330} zemin={RENK.altin} bitis={son - 0.1} />
      <Baslik t={t} bas={son + 0.3} metin="LOOK AT THE DRINK" x={1840} y={210} boyut={72} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "not just")} metin="not just one ingredient" x={1840} y={270} hiza="sag" genislik={640} boyut={38} />
    </>
  );
};

export default S30;

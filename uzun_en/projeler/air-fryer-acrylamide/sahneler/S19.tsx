// Sahne 19 — akrilamid hangi yiyeceklerde: kelimeyle sırayla etiketler.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(1, "breakfast cereal"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 16, 1860])}>
        <Etiket t={t} bas={K(1, "Fries")} capa={[560, 240]} konum={[220, 200]} metin="FRIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "potato chips")} capa={[450, 570]} konum={[215, 440]} metin="POTATO CHIPS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "toast")} capa={[1450, 300]} konum={[1760, 200]} metin="TOAST" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "crackers")} capa={[770, 840]} konum={[230, 880]} metin="CRACKERS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cookies")} capa={[1270, 640]} konum={[1740, 500]} metin="COOKIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "roasted coffee")} capa={[1520, 790]} konum={[1710, 900]} metin="ROASTED COFFEE" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1880, top: 640, transform: `translateX(-100%) scale(${sc})`, transformOrigin: "100% 50%", opacity: al }}>
        <Hap metin="+ CEREAL" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(0, "high heat")} bitis={c[1].bas + 0.6} metin="HIGH HEAT" x={960} y={68} boyut={76} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "brown")} bitis={c[1].bas + 0.6} metin="+ BROWNING" x={1140} y={68} boyut={56} renk={RENK.lacivert} />
    </>
  );
};

export default S19;

// Sahne 54 — hâlâ işlenmiş et; asıl mesele çoğu gün ne yediğin.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "Eating"), tTek = K(2, "No single"), tCok = K(3, "What you eat");
  const chip = (bas: number, metin: string, renk: string, x: number, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, tAz - 0.25) }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 32, 1800])}>
        <Etiket t={t} bas={K(0, "processed meat")} bitis={tAz - 0.25} capa={[520, 720]} konum={[330, 360]} metin="PROCESSED MEAT" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "linked with")} bitis={tAz - 0.25} metin="linked with" x={140} y={115} boyut={32} renk={RENK.gri} font="inter" agirlik={700} />
      {chip(K(0, "colorectal cancer"), "COLORECTAL CANCER", RENK.mercan, 560, 115)}
      {chip(K(0, "diabetes"), "DIABETES", RENK.mercan, 940, 115)}
      {chip(K(0, "heart disease"), "HEART DISEASE", RENK.mercan, 1280, 115)}
      {chip(K(0, "high in sodium"), "OFTEN HIGH IN SODIUM", RENK.altin, 560, 205)}
      {/* başlıklar sandviçin üstünde, salataya değmeden */}
      <BaslikBlok t={t} bas={tAz} bitis={tTek - 0.2} satirlar={["EAT IT", "LESS OFTEN"]} x={500} y={160} boyut={100} hiza="orta" />
      <BaslikBlok t={t} bas={tTek} bitis={tCok - 0.2} satirlar={["NO SINGLE SANDWICH", "DECIDES YOUR HEALTH"]} x={500} y={180} boyut={72} hiza="orta" />
      <BaslikBlok t={t} bas={tCok} satirlar={["MOST DAYS", "MATTER MORE"]} x={500} y={160} boyut={100} hiza="orta" />
    </>
  );
};

export default S54;

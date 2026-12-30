// Sahne 26 — sulu/yumuşak ile sıkı dokulu yiyecekler.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYum = K(1, "juicy"), tSik = K(1, "dense"), tDoku = K(2, "texture");
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 50, 1760])}>
        {/* sağ alttaki karalama kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1462, top: 800, width: 260, height: 130,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={tYum} capa={[320, 680]} konum={[300, 480]} metin="JUICY + SOFT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "soft") + 0.2} capa={[1070, 750]} konum={[1060, 1000 - 110]} metin="SOFT TOMATO" renk={RENK.mercan} />
        <Etiket t={t} bas={tSik} capa={[1150, 300]} konum={[1560, 330]} metin="DENSE CABBAGE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "one")} capa={[1370, 750]} konum={[1650, 860]} metin="DENSE CARROTS" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={["SAME", "TOXIN"]} x={80} y={180} boyut={104} bitis={tDoku - 0.3} />
      <Not t={t} bas={K(0, "very different")} metin="very different journeys" x={84} y={362} boyut={36} bitis={tDoku - 0.3} />
      <Baslik t={t} bas={tDoku} metin="TEXTURE" x={80} y={200} boyut={120} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "explain")} metin="the researchers' explanation" x={84} y={290} boyut={32} />
    </>
  );
};

export default S26;

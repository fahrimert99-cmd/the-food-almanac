// Sahne 2 — tek laboratuvar çalışması; püf noktası boyut.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBoyut = K(1, "size");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        {/* saat kadranındaki sahte küçük yazı */}
        <div style={{ position: "absolute", left: 918, top: 561, width: 128, height: 19, borderRadius: "50%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F6F0DA 0%, #F6F0DA 72%, rgba(246,240,218,0) 100%)" }} />
        <Etiket t={t} bas={tBoyut} capa={[560, 640]} konum={[280, 500]} metin="BIG PIECE" renk={RENK.lacivert} />
        <Etiket t={t} bas={tBoyut + 0.2} capa={[1370, 760]} konum={[1685, 640]} metin="SMALL PATTY" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one lab")} metin="ONE LAB STUDY" x={70} y={150} boyut={30} renk={RENK.altin} font="inter" aralik={5} />
      <Baslik t={t} bas={K(0, "little growth")} metin="LITTLE GROWTH" x={66} y={230} boyut={80} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "some meat")} metin="on some meat" x={72} y={310} boyut={36} renk={RENK.lacivert} font="inter" agirlik={700} />
      <VurguRozet t={t} bas={K(0, "nine")} vurgu="9 HOURS" not="left out" x={1620} y={130} genislik={400} />
      <Baslik t={t} bas={K(1, "catch")} metin="THE CATCH:" x={1620} y={385} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tBoyut} metin="SIZE" x={1620} y={475} boyut={104} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;

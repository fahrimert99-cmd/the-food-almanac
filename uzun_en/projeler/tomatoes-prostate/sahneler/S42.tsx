// Sahne 42 — alışkanlık 1: pişmiş domates.
import React from "react";
import { BaslikBlok, Etiket, Hap, Panel, Ikon, Kamera, Not, RENK, SP, VurguRozet, ANTON, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const HapG: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "One"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(2, "Marinara")} capa={[840, 850]} konum={[420, 930]} metin="MARINARA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "tomato soup")} capa={[320, 620]} konum={[330, 290]} metin="TOMATO SOUP" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "stewed")} capa={[960, 440]} konum={[900, 170]} metin="STEWED TOMATOES" renk={RENK.yesil} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={860} opak={0.97} />
      <div style={{ position: "absolute", left: 1530, top: 120, width: 100, height: 100, borderRadius: "50%", background: RENK.altin, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, opacity: al, transform: `scale(${sc})` }}>1</div>
      <BaslikBlok t={t} bas={K(1, "cooked")} satirlar={s.meta.baslik!.satirlar} x={1580} y={300} boyut={100} hiza="orta" />
      <HapG t={t} bas={K(1, "couple of times")} x={1580} y={540} metin="A COUPLE TIMES A WEEK" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "paste")} bitis={K(2, "half a cup") - 0.2} metin="or paste in a stew" x={1580} y={630} hiza="orta" boyut={36} />
      <VurguRozet t={t} bas={K(2, "half a cup")} x={1580} y={620} vurgu="½ CUP" not="marinara over beans: a fine start" genislik={480} />
      <Ikon t={t} bas={K(2, "fine start")} ad="onay" x={1580} y={880} boyut={84} />
    </>
  );
};

export default S42;

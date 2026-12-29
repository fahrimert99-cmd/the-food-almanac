// Sahne 19 — iki ölçüm yöntemi, iki farklı cevap.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Görseldeki sahte yazıyı örten yama (görsel koordinatı)
const Yama = ({ x, y, w, h, renk }: { x: number; y: number; w: number; h: number; renk: string }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%",
    background: `radial-gradient(closest-side, ${renk} 72%, ${renk}00 100%)` }} />
);

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        {/* görselin sert sağ kenarını kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 990, height: 1080,
          background: "linear-gradient(to right, rgba(245,242,234,0) 0px, #f5f2ea 140px, #f5f2ea 100%)" }} />
        <Yama x={735} y={546} w={96} h={34} renk="#ede4c6" />
        <Yama x={392} y={694} w={100} h={30} renk="#efeee2" />
        <Yama x={391} y={827} w={110} h={26} renk="#efeee2" />
        <Etiket t={t} bas={0.25} capa={[320, 770]} konum={[250, 250]} metin="BODY SCAN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "second method")} capa={[737, 660]} konum={[860, 100]} metin="SECOND METHOD" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "second method") + 0.3} satirlar={[s.meta.baslik?.satirlar[0] ?? ""]} x={1480} y={230} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "gain")} vurgu="A GAIN" not="muscle estimate, eating window group" x={1480} y={420} genislik={560} renk={RENK.yesil} />
      <BaslikBlok t={t} bas={K(2, "two different")} satirlar={[s.meta.baslik?.satirlar[1] ?? ""]} x={1480} y={760} boyut={100} hiza="orta"
        renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S19;

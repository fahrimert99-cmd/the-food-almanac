// Sahne 30 — bulgular: koroner kalp hastalığı ~%14, inme ~%10 daha düşük risk; ilişki, kanıt değil.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sH, aH] = pop(t, K(2, "clearly harmful"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(0, "heart disease")} capa={[300, 420]} konum={[250, 180]} metin="HEART" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "stroke")} capa={[800, 360]} konum={[880, 180]} metin="STROKE" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={0.45} metin="HIGHER CHEESE EATERS" x={1420} y={170} boyut={68} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "14 percent")} vurgu="–14%" not="coronary heart disease risk (about)" x={1420} y={250} genislik={540} boyut={130} />
      <VurguRozet t={t} bas={K(0, "10 percent")} vurgu="–10%" not="stroke risk (about)" x={1420} y={490} genislik={540} boyut={104} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "modest")} metin="MODEST DIFFERENCES" x={1420} y={750} boyut={64} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "not what")} metin="not what clear harm would predict" x={1420} y={805} boyut={32} hiza="orta" genislik={760} />
      <div style={{ position: "absolute", left: 1420, top: 892, transform: `translate(-50%,-50%) scale(${sH})`, opacity: aH }}>
        <Hap metin="A LINK, NOT PROOF" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S30;

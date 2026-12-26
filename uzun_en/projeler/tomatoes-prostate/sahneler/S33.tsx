// Sahne 33 — FDA'nın temkinli ifadesi: haftada ½–1 bardak.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Rozet: React.FC<{ t: number; bas: number; metin: string; x: number }> = ({ t, bas, metin, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 320, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.mercan} />
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [30, 30, 1840], [70, 70, 1720])}>
        <Etiket t={t} bas={K(0, "tomato sauce")} capa={[560, 640]} konum={[640, 905]} metin="TOMATO SAUCE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "allowed")} metin="WHAT THE FDA ALLOWED" x={1440} y={150} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <Not t={t} bas={K(0, "heavily hedged")} metin="a heavily hedged statement" genislik={700} x={1440} y={200} boyut={36} hiza="orta" />
      <Rozet t={t} bas={K(0, "very limited")} metin="VERY LIMITED" x={1250} />
      <Rozet t={t} bas={K(0, "preliminary")} metin="PRELIMINARY" x={1640} />
      <BaslikBlok t={t} bas={K(0, "half a cup")} satirlar={s.meta.baslik!.satirlar} x={1440} y={490} boyut={130} hiza="orta" />
      <Baslik t={t} bas={K(0, "may reduce")} metin="MAY REDUCE THE RISK" x={1440} y={780} boyut={56} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S33;

// Sahne 56 — kabı yanında götür: iki dakikalık bir soru.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoru = K(1, "two minute");
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1780])}>
        <Etiket t={t} bas={K(0, "container")} capa={[800, 280]} konum={[300, 200]} metin="THE CONTAINER" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, tSoru - 0.3, 0.6))} taraf="sag" genislik={820} />
      <VurguRozet t={t} bas={tSoru} vurgu="2 MIN" not="question" x={1560} y={180} genislik={380} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "tell you")} ad="soru" x={1560} y={470} zemin={RENK.altin} boyut={110} />
      <Baslik t={t} bas={K(1, "small change")} metin="IS THIS CHANGE" x={1560} y={620} boyut={70} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "right for you")} metin="RIGHT FOR YOU?" x={1560} y={715} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S56;

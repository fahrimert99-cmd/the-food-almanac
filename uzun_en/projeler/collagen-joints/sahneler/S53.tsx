// Sahne 53 — dördüncü madde: sınırlı bir deneme; iki diz çalışmasında günde 3 ve 10 g, altı ay.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, VurguRozet,  kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIki = K(2, "The two");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* sap üzerindeki sahte damga yaması */}
        <div style={{ position: "absolute", left: 788, top: 283, width: 64, height: 50, transform: "rotate(-36deg)",
          background: "radial-gradient(ellipse, #C4C3BC 0%, #C4C3BC 50%, rgba(196,195,188,0) 72%)" }} />
        <Etiket t={t} bas={K(1, "trial")} capa={[430, 560]} konum={[330, 270]} metin="A LIMITED TRIAL" renk={RENK.altin} boyut={32} />
        {/* görseldeki dikey ton dikişini yumuşatan bant */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 130, height: 1080,
          background: "linear-gradient(to right, rgba(245,244,236,0), #F5F4EC 40%, #F5F4EC 60%, rgba(245,244,236,0))" }} />
      </Kamera>
      <Panel a={1} genislik={1150} opak={0.97} />
      <VurguRozet t={t} bas={0.05} bitis={tIki - 0.2} vurgu="4" x={1400} y={330} boyut={180} genislik={260} />
      <Baslik t={t} bas={K(2, "3")} metin="3 TO 10 GRAMS" x={1400} y={300} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "a day")} metin={s.meta.baslik?.not ?? "daily amounts in two knee trials"} x={1400} y={385} hiza="orta" genislik={700} boyut={36} />
      <VurguRozet t={t} bas={K(2, "six")} vurgu="6 MONTHS" not="length of those trials" x={1400} y={490} boyut={84} genislik={470} />
      <VurguRozet t={t} bas={K(3, "No one")} vurgu="BEST DOSE?" not="not settled" x={1400} y={720} boyut={66} renk={RENK.mercan} genislik={470} />
    </>
  );
};

export default S53;

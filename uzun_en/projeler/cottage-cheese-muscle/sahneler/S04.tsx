// Sahne 4 — kiler rafı sola kaydırılır; sağda kanal adı ve "kabın içinde ne var?".
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOvgu = K(1, "praised"), tIc = K(2, "what is actually");
  return (
    <>
      <Kamera gorsel="tam/04" sinirla={false} pencere={kameraYolu(t, s.sure, [300, 30, 1920], [330, 60, 1840])}>
        {/* sağ kenardaki sahte imza kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1603, top: 790, width: 110, height: 220, background: kagit(1) }} />
        <Etiket t={t} bas={K(1, "cottage cheese")} capa={[640, 415]} konum={[470, 190]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={tOvgu - 0.2} metin={MARKA.ad.toUpperCase()} x={1610} y={400} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tOvgu} bitis={tIc - 0.2} metin="PRAISED AS" x={1610} y={360} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "protein food")} bitis={tIc - 0.2} metin="PROTEIN FOOD" x={1610} y={470} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tIc} metin="WHAT IS" x={1610} y={340} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "inside")} metin="INSIDE" x={1610} y={450} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "that cup")} metin="THE CUP?" x={1610} y={570} boyut={88} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S04;

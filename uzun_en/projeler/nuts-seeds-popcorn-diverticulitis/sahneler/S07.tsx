// Sahne 7 — çoğu kişi sorun yaşamaz; divertikülit %5'ten az.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tD = K(1, "Diverticulitis");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [20, 0, 1840], [60, 20, 1740])}>
        {/* alttaki sahte imzalar ve köşedeki rakam örtülür */}
        <div style={{ position: "absolute", left: 0, top: 1017, width: 1920, height: 63, background: kagit(1) }} />
        <Etiket t={t} bas={K(1, "a pouch")} capa={[575, 510]} konum={[1330, 830]} metin="ONE INFLAMED POUCH" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} renk={RENK.lacivert} bas={K(0, "Most people")} bitis={tD - 0.15} metin="MOST PEOPLE:" x={1500} y={380} boyut={96} hiza="orta" />
      <Baslik t={t} bas={K(0, "never")} bitis={tD - 0.15} metin="NO TROUBLE" x={1500} y={500} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} renk={RENK.lacivert} bas={c[1].bas} metin={s.meta.baslik!.satirlar[0]} x={1500} y={200} boyut={96} hiza="orta" />
      <Not t={t} bas={K(1, "inflamed")} metin="A pouch becomes inflamed" x={1500} y={275} hiza="orta" genislik={700} boyut={36} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "fewer than")} vurgu="<5%" not="of people with diverticulosis" x={1500} y={380} genislik={540} boyut={190} renk={RENK.mercan} />
    </>
  );
};

export default S07;

// Sahne 13 — Aberdeen testi: yıkama basmatiden ~%10 aldı, diğerlerinden daha az.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        {/* bardaktaki pembe leke su rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1085, top: 405, width: 270, height: 230,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #D3DBDD 0%, #D3DBDD 62%, rgba(211,219,221,0) 100%)" }} />
        <div style={{ position: "absolute", left: 1440, top: 730, width: 180, height: 110,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(0.9)} 40%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "Rinsing")} capa={[1250, 700]} konum={[1640, 620]} metin="RINSE WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "basmati rice")} capa={[640, 560]} konum={[280, 450]} metin="BASMATI" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "University")} bitis={K(1, "about") - 0.35} metin="UNIVERSITY OF ABERDEEN" x={580} y={230} boyut={66}
        renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "about")} vurgu="≈10%" not="taken from basmati" x={580} y={140} genislik={440} boyut={112} />
      <Baslik t={t} bas={K(1, "less from other")} metin="OTHER KINDS: LESS" x={580} y={355} boyut={54} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S13;

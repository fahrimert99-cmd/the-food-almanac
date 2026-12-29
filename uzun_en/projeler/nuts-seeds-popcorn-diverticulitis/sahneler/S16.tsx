// Sahne 16 — eski kural yanlış çıktı: sık patlamış mısır yiyenlerde risk daha düşük.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, Baslik, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tKural = K(0, "old rule"), tFazla = K(0, "more trouble"), tHayir = K(1, "didn't");
  const tMisir = K(2, "popcorn"), tSayi = K(2, "28 percent"), tRisk = K(2, "lower risk");
  const cik = K(2, "Men") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [20, 12, 1870], [0, 60, 1760])}>
        <Etiket t={t} bas={tMisir} capa={[620, 320]} konum={[560, 150]} renk={RENK.altin} metin="POPCORN" />
      </Kamera>
      <Not t={t} bas={tKural} bitis={cik} metin="IF THE OLD RULE WERE RIGHT" x={1580} y={290} hiza="orta" genislik={640} boyut={32} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={tFazla} bitis={cik} satirlar={["MORE", "TROUBLE?"]} x={1580} y={430} boyut={110} hiza="orta" />
      <Ikon t={t} bas={tHayir} bitis={cik} ad="carpi" x={1580} y={710} boyut={150} zemin={RENK.mercan} />
      <Baslik t={t} bas={cik + 0.3} metin={b?.satirlar[0] ?? "NOT MORE."} x={1580} y={240} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tSayi} metin={b?.satirlar[1] ?? "LESS."} x={1580} y={370} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tSayi + 0.15} vurgu={b?.vurgu ?? "–28%"} x={1580} y={470} genislik={480} boyut={150} renk={RENK.yesil} />
      <Not t={t} bas={tRisk} metin="LOWER RISK OF DIVERTICULITIS" x={1580} y={710} hiza="orta" genislik={520} boyut={32} agirlik={800} />
      <Not t={t} bas={K(2, "twice")} metin="Men eating popcorn twice a week or more" x={1580} y={780} hiza="orta" genislik={520} boyut={30} />
    </>
  );
};

export default S16;

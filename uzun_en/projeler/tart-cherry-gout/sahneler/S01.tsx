// Sahne 1 — kiraz suyu ve gut: anahtar sayı (Zhang 2012).
import React from "react";
import { Baslik, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t633 = K(1, "633");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1820])}>
        {/* görselin sağdaki sert kenarını kâğıtla yumuşat */}
        <div style={{ position: "absolute", left: 940, top: 0, width: 980, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 180px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "cherry juice")} capa={[520, 350]} konum={[200, 230]} metin="CHERRY JUICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "eating cherries")} capa={[870, 750]} konum={[1010, 900]} metin="CHERRIES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "key number")} bitis={t633 - 0.15} metin="ONE KEY NUMBER" x={1500} y={470} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <BaslikBlok t={t} bas={t633} satirlar={b.satirlar} x={1500} y={240} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "35")} vurgu={b.vurgu!} x={1500} y={490} boyut={176} genislik={520} />
      <Not t={t} bas={K(1, "lower")} metin={b.not!} x={1500} y={750} boyut={36} hiza="orta" genislik={560} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={t633} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;

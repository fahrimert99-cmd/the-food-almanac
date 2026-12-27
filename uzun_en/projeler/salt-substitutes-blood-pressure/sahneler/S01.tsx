// Sahne 1 — iki tuzluk, büyük deneme, %14 daha az inme
import React from "react";
import { Baslik, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, sayac } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(0, "21,000"), tSon = K(0, "14 percent");
  const cikis = tSon - 0.35;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [30, 30, 1760])}>
        {/* görselin sağdaki keskin kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 990, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 200px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "regular salt")} capa={[420, 600]} konum={[240, 380]} metin="REGULAR SALT" renk={RENK.mercan} boyut={28} />
        <Etiket t={t} bas={K(0, "potassium blend")} capa={[720, 560]} konum={[1010, 380]} metin="POTASSIUM BLEND" renk={RENK.yesil} boyut={28} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {t >= tSayi - 0.1 && (
        <Baslik t={t} bas={tSayi} bitis={cikis} metin={"≈ " + Number(sayac(t, tSayi, 21000, 0.9)).toLocaleString("en-US")} x={1540} y={340}
          boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      )}
      <Not t={t} bas={K(0, "high risk")} bitis={cikis} metin="HIGH-RISK ADULTS" x={1540} y={450} genislik={600} hiza="orta" boyut={40} agirlik={800} />
      <Not t={t} bas={K(0, "rural China")} bitis={cikis} metin="IN RURAL CHINA" x={1540} y={540} genislik={600} hiza="orta" boyut={34} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={tSon} satirlar={s.meta.baslik!.satirlar} x={1540} y={300} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={tSon + 0.35} vurgu={s.meta.baslik!.vurgu!} x={1540} y={560} boyut={150} genislik={440} />
    </>
  );
};

export default S01;

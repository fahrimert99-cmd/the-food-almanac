// Sahne 49 — güvenlik notu: potasyum klorür.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKlorur = K(1, "potassium chloride"), tTuz = K(1, "potassium salt");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 18, 1850])}>
        {/* görselin sağ yarısındaki ek yeri ve masanın keskin kenarı kâğıda eritilir */}
        <div style={{ position: "absolute", left: 830, top: 0, width: 1090, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 115px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "lower sodium foods")} capa={[720, 500]} konum={[900, 900]} metin="LOWER SODIUM FOODS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "salt substitutes")} capa={[370, 320]} konum={[230, 110]} metin="SALT SUBSTITUTES" renk={RENK.altin} />
      </Kamera>
      <Ikon t={t} bas={K(0, "safety")} ad="uyari" x={1420} y={150} boyut={100} zemin={RENK.altin} />
      <Not t={t} bas={K(0, "safety")} metin="A SAFETY NOTE" x={1420} y={215} hiza="orta" genislik={500} agirlik={800} />
      <BaslikBlok t={t} bas={tKlorur - 0.1} satirlar={s.meta.baslik!.satirlar} x={1420} y={345} boyut={124} hiza="orta" />
      <HapP t={t} bas={tKlorur} x={1420} y={620} metin="POTASSIUM CHLORIDE" />
      <Not t={t} bas={K(1, "label")} metin="on a label, may be called" x={1420} y={680} hiza="orta" genislik={600} />
      <VurguRozet t={t} bas={tTuz} vurgu="POTASSIUM SALT" x={1420} y={750} genislik={640} boyut={72} />
    </>
  );
};

export default S49;

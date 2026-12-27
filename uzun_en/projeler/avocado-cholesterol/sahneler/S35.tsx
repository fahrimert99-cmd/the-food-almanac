// Sahne 35 — bir yemek kaşığı tereyağı ile üçte bir avokado karşılaştırması.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, kagit } from "../kutuphane";

// görsel kenarlarını kâğıda yumuşatır (dikiş izi kalmasın)
const Kenar: React.FC = () => (
  <>
    {["right", "left", "bottom", "top"].map((y) => (
      <div key={y} style={{ position: "absolute", left: -2, top: -2, width: 1924, height: 1084,
        background: `linear-gradient(to ${y}, ${kagit(1)} 0px, ${kagit(0)} 90px)` }} />
    ))}
  </>
);

const Kart: React.FC<{ t: number; bas: number; x: number; ad: string; alt: string; gBas: number; g: string; kBas: number; k: string; renk: string }> =
  ({ t, bas, x, ad, alt, gBas, g, kBas, k, renk }) => {
    const [sc, al] = pop(t, bas, 0.5);
    const [gs, ga] = pop(t, gBas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 340, width: 360, height: 520, transform: `scale(${sc})`, opacity: al, background: "#FCF8EC",
        border: `4px solid ${renk}`, borderRadius: 30, boxShadow: "0 12px 30px rgba(48,40,34,0.18)", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 56, marginTop: 22, color: renk }}>{ad}</div>
        <div style={{ fontSize: 26 }}>{alt}</div>
        <div style={{ opacity: ga, transform: `scale(${gs})`, marginTop: 40 }}>
          <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 128, lineHeight: 1.1, color: renk }}>{g}</div>
          <div style={{ fontSize: 28 }}>saturated fat</div>
        </div>
        <div style={{ opacity: eout(ilerle(t, kBas, 0.4)), marginTop: 36, borderTop: "3px solid #E4DDCB", margin: "36px 34px 0", paddingTop: 20, fontSize: 36 }}>{k}</div>
      </div>
    );
  };

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" sinirla={false} pencere={kameraYolu(t, s.sure, [20, 0, 1980], [50, 15, 1920])}>
        <Kenar />
        <Etiket t={t} bas={K(1, "salted butter")} capa={[430, 470]} konum={[330, 170]} metin="SALTED BUTTER" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(2, "avocado")} capa={[640, 720]} konum={[400, 900]} metin="AVOCADO" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.05, 0.5))} genislik={1000} />
      <Baslik t={t} bas={K(0, "compare")} metin="BUTTER OR AVOCADO?" x={1460} y={220} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Kart t={t} bas={K(1, "One tablespoon")} x={1080} ad="BUTTER" alt="1 tablespoon" gBas={K(1, "7 grams")} g="≈7 g" kBas={K(1, "100 calories")} k="≈100 calories" renk={RENK.mercan} />
      <Kart t={t} bas={K(2, "A third")} x={1480} ad="AVOCADO" alt="one third" gBas={K(2, "1 gram")} g="≈1 g" kBas={K(2, "80 calories")} k="≈80 calories" renk={RENK.yesil} />
    </>
  );
};

export default S35;

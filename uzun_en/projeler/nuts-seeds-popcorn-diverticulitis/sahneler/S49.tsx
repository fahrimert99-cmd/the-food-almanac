// Sahne 49.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, ANTON, pop, Baslik, Not, Ikon } from "../kutuphane";

// adım numarası rozeti
const Adim: React.FC<{ t: number; n: number; x: number; y: number }> = ({ t, n, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 96, height: 96, borderRadius: "50%", background: RENK.altin, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, transform: `scale(${sc})`,
      opacity: al, border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n}</div>
  );
};

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAl = K(3, "nut allergy");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 24, 1840])}>
        <Etiket t={t} bas={K(2, "popcorn")} capa={[720, 470]} konum={[230, 280]} metin="PLAIN POPCORN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "unsalted nuts")} capa={[1270, 600]} konum={[1330, 390]} metin="UNSALTED NUTS" renk={RENK.yesil} />
      </Kamera>
      <Adim t={t} n={4} x={60} y={44} />
      <Baslik t={t} bas={K(1, "Mind")} metin="MIND THE EXTRAS" x={184} y={94} boyut={72} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "salt")} metin="Less salt and butter" x={1610} y={560} genislik={280} boyut={38} agirlik={800} />
      <Ikon t={t} bas={tAl} ad="uyari" x={1745} y={720} boyut={88} zemin={RENK.mercan} />
      <Baslik t={t} bas={tAl} metin="NUT ALLERGY?" x={1745} y={814} boyut={56} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(3, "still off")} metin="Nuts stay off" x={1745} y={852} boyut={32} agirlik={800} hiza="orta" genislik={360} />
    </>
  );
};

export default S49;

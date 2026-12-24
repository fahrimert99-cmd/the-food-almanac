// Sahne 53 — adım 3: hafta boyunca çeşit.
import React from "react";
import { Baslik, Etiket, Kamera, ANTON, INTER, RENK, SP, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Adım rozeti: beş adımlık dizi
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex",
      alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", color: "#fff",
      fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>
      <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const pYer = einout(ilerle(t, K(4, "regular"), 0.9));
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1860])}>
        <Etiket t={t} bas={K(2, "Blueberries")} capa={[265, 690]} konum={[265, 820]} metin="BLUEBERRIES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "grapes")} capa={[610, 690]} konum={[610, 820]} metin="GRAPES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "apples")} capa={[950, 690]} konum={[950, 820]} metin="APPLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "pears")} capa={[1300, 690]} konum={[1300, 820]} metin="PEARS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "frozen")} bitis={K(3, "You don't")} capa={[250, 440]} konum={[330, 300]} metin="FROZEN IS HANDY" renk={RENK.lacivert} />
        {/* düzenli yer: kâselerin altında altın çizgi */}
        <div style={{ position: "absolute", left: 110, top: 880, height: 8, borderRadius: 4, width: 1700 * pYer, background: RENK.altin }} />
      </Kamera>
      <Adim t={t} no={3} x={56} y={56} />
      <Baslik t={t} bas={K(1, "Mix it up")} bitis={K(3, "You don't") - 0.2} metin="MIX IT UP" x={960} y={180} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(3, "drop")} bitis={K(4, "Just give") - 0.1} metin="KEEP WHAT YOU ENJOY" x={960} y={220} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(4, "regular")} metin="A REGULAR PLACE" x={960} y={220} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S53;

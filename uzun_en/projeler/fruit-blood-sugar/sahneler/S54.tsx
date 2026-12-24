// Sahne 54 — adım 4: protein ya da yağla eşleştir; kahvaltıda portakal.
import React from "react";
import { Baslik, Etiket, Kamera, ANTON, INTER, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

// Senkron hap
const Rozet: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKahv = K(3, "breakfast");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(1, "plain yogurt")} capa={[680, 570]} konum={[240, 640]} metin="PLAIN YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "few nuts")} capa={[760, 460]} konum={[240, 390]} metin="A FEW NUTS" renk={RENK.koyuYesil} />
      </Kamera>
      <Adim t={t} no={4} x={56} y={56} />
      <Baslik t={t} bas={K(1, "pairing")} bitis={K(2, "What else") - 0.2} metin="PAIR IT UP" x={960} y={140} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(1, "protein or fat")} bitis={tKahv - 0.2} metin="PROTEIN OR FAT" x={1650} y={350} renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(2, "blood sugar")} bitis={tKahv - 0.2} metin="CAN CHANGE BLOOD SUGAR RESPONSE" x={960} y={150} renk={RENK.lacivert} boyut={36} />
      <Rozet t={t} bas={tKahv} metin="AT BREAKFAST" x={960} y={60} renk={RENK.altin} boyut={28} />
      <Rozet t={t} bas={K(3, "glass of juice")} metin="GLASS OF JUICE" x={720} y={158} renk={RENK.mercan} boyut={38} />
      <Baslik t={t} bas={K(3, "small orange")} metin="→" x={960} y={158} boyut={70} hiza="orta" renk={RENK.altin} />
      <Rozet t={t} bas={K(3, "small orange")} metin="SMALL ORANGE" x={1195} y={158} renk={RENK.yesil} boyut={38} />
      <Rozet t={t} bas={K(3, "peel and chew")} metin="PEEL AND CHEW" x={1650} y={430} renk={RENK.yesil} />
    </>
  );
};

export default S54;

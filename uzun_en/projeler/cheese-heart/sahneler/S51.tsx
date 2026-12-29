import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// İpucu kartları kasenin iki yanında, rendeleme etiketleri altta
const Kart: React.FC<{ t: number; bas: number; altBas: number; x: number; no: string; baslik: string; alt: string }> = ({
  t, bas, altBas, x, no, baslik, alt,
}) => {
  const [sc, a] = pop(t, bas, 0.55);
  const [, a2] = pop(t, altBas, 0.5);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 270, width: 400, height: 310, boxSizing: "border-box", opacity: a,
      transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 28, padding: "18px 20px",
      textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 56, color: RENK.altin, lineHeight: 1.1 }}>{no}</div>
      <div style={{ fontFamily: ANTON, fontSize: 52, color: RENK.lacivert, lineHeight: 1.2 }}>{baslik}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 29, color: RENK.koyuYesil, lineHeight: 1.3, marginTop: 12, opacity: a2 }}>{alt}</div>
    </div>
  );
};

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(2, "Grated finely")} capa={[985, 620]} konum={[1660, 730]} metin="GRATED FINELY" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "soup")} capa={[640, 690]} konum={[300, 770]} metin="SOUP OR VEGETABLES" renk={RENK.yesil} />
      </Kamera>
      <Kart t={t} bas={K(0, "replace")} altBas={K(0, "like butter")} x={40} no="1" baslik="SWAP IT IN" alt="Replace butter or processed meat" />
      <Kart t={t} bas={K(1, "strong flavor")} altBas={K(1, "Parmesan")} x={1480} no="2" baslik="BOLD FLAVOR" alt="Parmesan: a little goes further" />
    </>
  );
};
export default S51;

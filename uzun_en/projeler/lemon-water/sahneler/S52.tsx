// Terazi: limonun kattıkları, sonra gösterilmeyen iddialar.
import React from "react";
import { ANTON, Etiket, Ikon, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; y: number; w: number; ust: string; alt: string; renk: string }> = ({
  t, bas, x, y, w, ust, alt, renk,
}) => {
  const [sc, a] = pop(t, bas, 0.5);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, opacity: a, transform: `scale(${sc})`, textAlign: "center",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 0 16px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 44, lineHeight: 1.15, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: renk }}>{alt}</div>
    </div>
  );
};

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cikis = K(1, "It has") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "vitamin C")} bitis={cikis} capa={[500, 600]} konum={[250, 290]} metin="VITAMIN C" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "citric acid")} bitis={cikis} capa={[1425, 620]} konum={[1690, 290]} metin="CITRIC ACID" renk={RENK.altin} />
      </Kamera>
      <Kart t={t} bas={K(1, "detox")} x={735} y={300} w={300} ust="LIVER DETOX" alt="NOT SHOWN" renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "detox") + 0.25} ad="carpi" x={735} y={470} boyut={80} zemin={RENK.mercan} />
      <Kart t={t} bas={K(1, "burn fat")} x={1185} y={300} w={300} ust="FAT BURNING" alt="NOT SHOWN" renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "burn fat") + 0.25} ad="carpi" x={1185} y={470} boyut={80} zemin={RENK.mercan} />
      <Kart t={t} bas={K(1, "stone benefit")} x={960} y={790} w={520} ust="STONE BENEFIT" alt="STILL UNCERTAIN" renk={RENK.altin} />
    </>
  );
};

export default S52;

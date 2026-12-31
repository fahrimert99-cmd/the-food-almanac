// Sahne 29 — besin puanları: genelde benzer, birkaç istisna.
import React from "react";
import { Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; renk: string; children: React.ReactNode }> = ({ t, bas, x, y, renk, children }) => {
  const [sc, a] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, 0) scale(${sc})`, background: RENK.kagitAcik,
      border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 26px", textAlign: "center", whiteSpace: "nowrap", fontFamily: INTER,
      fontWeight: 800, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>{children}</div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDiger = K(3, "For the other");
  const [sc, al] = pop(t, K(1, "turnip greens"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1820])}>
        <Etiket t={t} bas={K(1, "Fresh spinach")} capa={[600, 400]} konum={[250, 215]} metin="FRESH SPINACH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "Canned")} capa={[1320, 720]} konum={[1665, 650]} metin="CANNED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "broadly similar")} bitis={tDiger - 0.35} metin="BROADLY SIMILAR" x={66} y={94} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tDiger} metin="OTHERS: COMPARABLE" x={66} y={94} boyut={68} renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 250, top: 800, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
        <Hap metin="TURNIP GREENS" renk={RENK.yesil} />
      </div>
      <Kutu t={t} bas={K(1, "came out ahead")} x={250} y={874} renk={RENK.yesil}><span style={{ fontSize: 24 }}>FRESH CAME OUT AHEAD</span></Kutu>
      <Kutu t={t} bas={K(2, "scored higher")} x={1665} y={760} renk={RENK.altin}>
        <div style={{ fontSize: 28 }}>GREEN BEANS<br />+ CARROTS</div>
        <div style={{ fontSize: 22, color: RENK.altin, marginTop: 4 }}>SCORED HIGHER</div>
      </Kutu>
    </>
  );
};

export default S29;

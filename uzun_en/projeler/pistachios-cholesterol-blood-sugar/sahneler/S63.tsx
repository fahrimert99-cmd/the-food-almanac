// Sahne 63 — ne yapmalı: tuzsuz, yaklaşık 1 ons, atıştırmalık yerine; tedaviye destek.
import React from "react";
import { AdimAkisi, ANTON, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S63: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "support your treatment"), 0.5);
  const [s2, a2] = pop(t, K(1, "never stand in"), 0.5);
  const kart = (renk: string): React.CSSProperties => ({
    width: 310, textAlign: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 22,
    padding: "10px 8px 12px", fontFamily: ANTON, fontSize: 44, lineHeight: 1.2, color: renk,
    boxShadow: "0 10px 26px rgba(48,40,34,0.18)",
  });
  return (
    <>
      <Kamera gorsel="tam/63" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 10, 1820])}>
        <Etiket t={t} bas={K(0, "pistachios")} capa={[960, 790]} konum={[520, 885]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      <AdimAkisi t={t} x={880} y={62} boyut={30} adimlar={[
        { bas: K(0, "unsalted"), metin: "UNSALTED", renk: RENK.yesil },
        { bas: K(0, "about an ounce"), metin: "ABOUT 1 OUNCE", renk: RENK.altin },
        { bas: K(0, "replace"), metin: "SWAP A SNACK", renk: RENK.koyuYesil },
      ]} />
      <div style={{ position: "absolute", left: 810, top: 150, transform: `scale(${s1})`, opacity: a1 }}>
        <div style={kart(RENK.koyuYesil)}>SUPPORTS<br />TREATMENT</div>
      </div>
      <div style={{ position: "absolute", left: 810, top: 306, transform: `scale(${s2})`, opacity: a2 }}>
        <div style={kart(RENK.mercan)}>NEVER<br />REPLACES IT</div>
      </div>
    </>
  );
};

export default S63;

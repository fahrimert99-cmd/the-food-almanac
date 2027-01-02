// Sahne 14 — HDL neredeyse değişmedi; dengede duran terazi.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kutular = [
    { bas: K(1, "newer review"), sonuc: K(1, "no clear change"), ust: "NEWER REVIEW", deger: "NO CLEAR CHANGE", x: 44 },
    { bas: K(1, "older one"), sonuc: K(1, "very slight dip"), ust: "OLDER REVIEW", deger: "≈ 1 POINT LOWER", x: 1526 },
  ];
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "barely moved")} capa={[972, 280]} konum={[1330, 130]} metin="BARELY MOVED" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "HDL")} metin="HDL" x={70} y={190} boyut={150} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 74, top: 286, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert,
        opacity: eout(ilerle(t, K(0, "HDL") + 0.2, 0.5)) }}>“good” cholesterol</div>
      {kutular.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const a = eout(ilerle(t, k.sonuc, 0.4));
        return (
          <div key={k.ust} style={{ position: "absolute", left: k.x, top: 700, width: 350, boxSizing: "border-box", transform: `scale(${sc})`,
            opacity: al, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "18px 16px",
            textAlign: "center", fontFamily: INTER, fontWeight: 800, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.altin }}>{k.ust}</div>
            <div style={{ fontSize: 30, marginTop: 10, color: RENK.lacivert, opacity: a, whiteSpace: "nowrap" }}>{k.deger}</div>
          </div>
        );
      })}
    </>
  );
};

export default S14;

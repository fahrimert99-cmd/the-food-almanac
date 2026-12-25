// Sahne 16 — parkta yürüyüş: diz rahatlığı arttı; fayda en çok iki alt grupta göründü.
import React from "react";
import { Etiket, INTER, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, x: number, y: number, metin: string, renk: string, boyut = 34) => {
    const [sc, al] = pop(t, bas, 0.5);
    return al > 0 ? (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "12px 32px", fontFamily: INTER, fontWeight: 800,
        fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.22)" }}>{metin}</div>
    ) : null;
  };
  return (
    <>
      {/* pencere, alttaki sahte imzaları dışarıda bırakır */}
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [130, 20, 1680], [160, 45, 1620])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[1340, 790]} konum={[1190, 640]} metin="COLLAGEN" renk={RENK.koyuYesil} />
      </Kamera>
      {kart(K(0, "improved"), 420, 110, "KNEE COMFORT IMPROVED", RENK.koyuYesil)}
      <Ikon t={t} bas={K(0, "significantly")} ad="onay" x={735} y={146} boyut={80} />
      {kart(K(1, "greatest"), 1420, 170, "BIGGEST BENEFIT IN:", RENK.altin, 32)}
      {kart(K(1, "more worn"), 1420, 280, "MORE WORN JOINTS", RENK.yesil)}
      {kart(K(1, "little protein"), 1420, 390, "LOW MEAT PROTEIN", RENK.yesil)}
    </>
  );
};

export default S16;

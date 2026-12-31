// Sahne 62 — anasonlu şeker vs meyan kökü çayı; içindekiler listesi.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: renk, color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
      {metin}
    </div>
  );
};

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/62" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "Anise-flavored candy")} capa={[390, 420]} konum={[420, 230]} metin="ANISE-FLAVORED CANDY" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "licorice root tea")} capa={[1000, 420]} konum={[1180, 230]} metin="LICORICE ROOT TEA" renk={RENK.mercan} />
      </Kamera>
      <Kutu t={t} bas={K(0, "no licorice")} x={430} y={875} metin="OFTEN NO LICORICE" renk={RENK.koyuYesil} />
      <Kutu t={t} bas={K(0, "can carry")} x={1000} y={875} metin="CAN CARRY THE COMPOUND" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "ingredient list")} metin="CHECK THE INGREDIENT LIST" x={960} y={100} boyut={76} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S62;

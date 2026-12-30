// Sahne 36: yumuşak meyve-sebzeler atılır; elma tabloda yok
import React from "react";
import { ANTON, Baslik, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEl = K(1, "Apples");
  const a = eout(ilerle(t, K(1, "throw it out"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [60, 50, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "peaches")} capa={[460, 400]} konum={[220, 300]} metin="PEACHES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cucumbers")} capa={[760, 530]} konum={[500, 180]} metin="CUCUMBERS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "tomatoes")} capa={[1100, 790]} konum={[1420, 900]} metin="TOMATOES" renk={RENK.mercan} />
        <Etiket t={t} bas={tEl} capa={[1500, 450]} konum={[1700, 210]} metin="APPLES: NOT NAMED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "should go")} bitis={tEl - 0.2} metin="THESE GO TOO" x={960} y={130} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "unsure")} metin="UNSURE?" x={960} y={92} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 146, transform: "translateX(-50%)", opacity: a, whiteSpace: "nowrap",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "4px 36px", fontFamily: ANTON, fontSize: 46 }}>THROW IT OUT</div>
    </>
  );
};

export default S36;

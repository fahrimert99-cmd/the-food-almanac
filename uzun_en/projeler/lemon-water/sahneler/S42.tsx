// Sahne 42 — yanma olursa limonu çıkar; yeni ya da şiddetli göğüs ağrısında yardım al.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tYeni = K(1, "new or severe"), tYardim = K(1, "medical help");
  const bitis = c[1].bas - 0.2;
  const pKart = eout(ilerle(t, tYeni, 0.5));
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "lemon out")} capa={[1180, 330]} konum={[1070, 140]} metin="LEAVE IT OUT" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={960} y={690} aralik={84} boyut={40} genislik={640} isaret="nokta" ogeler={[
        { bas: K(0, "burning"), metin: "Burning", renk: RENK.mercan, bitis },
        { bas: K(0, "sour taste"), metin: "Sour taste", renk: RENK.mercan, bitis },
        { bas: K(0, "chest discomfort"), metin: "Chest discomfort", renk: RENK.mercan, bitis },
      ]} />
      <div style={{ opacity: sol(t, bitis) }}>
        <Baslik t={t} bas={K(0, "simply leave")} metin="PLAIN WATER" x={1660} y={330} boyut={64} hiza="orta" renk={RENK.koyuYesil} />
      </div>
      {pKart > 0 && (
        <div style={{ position: "absolute", left: 900, top: 690, width: 940, height: 250, opacity: pKart, background: "#FCF8EC",
          border: `4px solid ${RENK.mercan}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
      )}
      <Baslik t={t} bas={tYeni} metin="NEW OR SEVERE CHEST PAIN?" x={1370} y={765} boyut={54} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tYardim} metin="GET MEDICAL HELP NOW" x={1370} y={865} boyut={68} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S42;

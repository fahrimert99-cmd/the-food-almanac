// Sahne 46 — iki: ısıtma için yapılmamış kaplar.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Two"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "margarine")} capa={[520, 420]} konum={[260, 250]} metin="MARGARINE TUB" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "yogurt")} capa={[620, 830]} konum={[300, 875]} metin="YOGURT CUP" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "takeout")} capa={[880, 790]} konum={[1150, 880]} metin="TAKEOUT BOX" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "water bottles")} capa={[815, 330]} konum={[1100, 190]} metin="WATER BOTTLE" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1600, top: 180, width: 110, height: 110, borderRadius: "50%", background: RENK.altin,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 64,
        transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>2</div>
      <BaslikBlok t={t} bas={K(2, "not made")} satirlar={s.meta.baslik!.satirlar} x={1600} y={330} boyut={104} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Liste t={t} x={1370} y={580} aralik={96} boyut={32} genislik={520} isaret="carpi" ogeler={[
        { bas: K(3, "storage bags"), metin: "Storage bags", renk: RENK.mercan },
        { bas: K(3, "grocery"), metin: "Grocery bags", renk: RENK.mercan },
        { bas: K(3, "dinner trays"), metin: "Dinner trays: one use", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S46;

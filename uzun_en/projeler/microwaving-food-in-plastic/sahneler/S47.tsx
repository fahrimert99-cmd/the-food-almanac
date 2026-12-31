// Sahne 47 — üç: streç film yemeğe değmesin; buhar çıksın.
import React from "react";
import { ANTON, Etiket, Kamera, Liste, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Three"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(2, "paper towel")} capa={[1250, 870]} konum={[1640, 880]} metin="PAPER TOWEL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "ceramic plate")} capa={[1300, 420]} konum={[1620, 230]} metin="CERAMIC PLATE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "gap")} capa={[880, 430]} konum={[520, 185]} metin="LEAVE A GAP" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(3, "steam")} kaynak={[800, 500]} hedef={[780, 220]} adet={30} kavis={-60} renk="#8FA6B5" boyut={7} tohum="buhar" />
      </Kamera>
      <div style={{ position: "absolute", left: 130, top: 190, width: 110, height: 110, borderRadius: "50%", background: RENK.altin,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 64,
        transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>3</div>
      <Liste t={t} x={60} y={330} boyut={32} genislik={480} isaret="carpi" ogeler={[
        { bas: K(1, "plastic wrap"), metin: "Wrap touching food", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={60} y={440} aralik={96} boyut={32} genislik={480} isaret="onay" ogeler={[
        { bas: K(2, "parchment"), metin: "Parchment paper" },
        { bas: K(2, "wax paper"), metin: "Wax paper" },
      ]} />
    </>
  );
};

export default S47;

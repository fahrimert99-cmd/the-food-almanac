// Sahne 18 — nedeni sınamak: bir tepside yemek değişir, diğerinde aynı kalır; Avustralya ekibi.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, ANTON, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sv, av] = pop(t, K(0, "compare them"), 0.5);
  const [sa, aa] = pop(t, K(1, "middle of the 2010s"), 0.55);
  const [sb, ab] = pop(t, K(1, "Australian team"), 0.55);
  const hap = (sc: number, al: number, x: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: x, top: 905, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={38} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "change what people eat")} capa={[1150, 340]} konum={[660, 240]} metin="CHANGE THE FOOD" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "food stays the same")} capa={[420, 500]} konum={[330, 360]} metin="FOOD STAYS THE SAME" renk={RENK.lacivert} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "test cause")} metin="TO TEST CAUSE" x={960} y={112} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 640, transform: `translate(-50%, -50%) scale(${sv})`, opacity: av,
        width: 110, height: 110, borderRadius: "50%", background: RENK.lacivert, color: "#fff", display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 52, border: `5px solid ${RENK.kagitAcik}` }}>VS</div>
      {hap(sa, aa, 750, "MID-2010s", RENK.altin)}
      {hap(sb, ab, 1170, "AUSTRALIAN TEAM", RENK.koyuYesil)}
    </>
  );
};

export default S18;

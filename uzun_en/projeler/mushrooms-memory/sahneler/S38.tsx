// Sahne 38 — denemelerin özeti: umut veren işaretler, ama kısa ve birbirinden farklı.
import React from "react";
import { IkonYol, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Baslik, Etiket, Not } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; ikon?: "onay" | "carpi" | "soru" | "saat" | "uyari"; renk?: string; boyut?: number; bitis?: number }> =
  ({ t, bas, x, y, metin, ikon, renk = RENK.lacivert, boyut = 30, bitis = 1e9 }) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a, display: "flex",
        alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
        padding: ikon ? "9px 26px 9px 10px" : "12px 28px", fontFamily: INTER, fontWeight: 800, fontSize: boyut, letterSpacing: 1.5,
        color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        {ikon && <span style={{ width: boyut * 1.4, height: boyut * 1.4, borderRadius: "50%", background: renk, display: "flex", alignItems: "center",
          justifyContent: "center" }}><IkonYol ad={ikon} boyut={boyut * 0.9} renk="#fff" /></span>}
        {metin}
      </div>
    );
  };

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(2, "But most");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 10, 1840])}>
        <Etiket t={t} bas={K(2, "few months")} capa={[1310, 420]} konum={[1670, 210]} metin="A FEW MONTHS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "the trials")} bitis={K(1, "hopeful") - 0.3} metin="THE TRIALS?" x={620} y={90} boyut={78} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "hopeful")} bitis={tAma - 0.2} metin="SOME HOPEFUL SIGNALS" x={620} y={90} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "cannot")} metin="CAN'T SIMPLY ADD UP" x={620} y={90} boyut={78} hiza="orta" renk={RENK.lacivert} />
      <Kutu t={t} bas={K(1, "remembering words")} x={200} y={300} metin="WORD MEMORY" boyut={27} ikon="onay" renk={RENK.yesil} />
      <Kutu t={t} bas={K(1, "mild memory")} x={200} y={650} metin="MILD MEMORY" ikon="onay" renk={RENK.yesil} boyut={27} />
      <Not t={t} bas={K(2, "different")} metin="DIFFERENT:" x={1730} y={480} hiza="orta" genislik={300} boyut={30} agirlik={800} />
      <Kutu t={t} bas={K(2, "mushrooms")} x={1720} y={570} metin="MUSHROOMS" renk={RENK.altin} />
      <Kutu t={t} bas={K(2, "doses")} x={1720} y={660} metin="DOSES" renk={RENK.altin} />
      <Kutu t={t} bas={K(2, "tests")} x={1720} y={750} metin="TESTS" renk={RENK.altin} />
    </>
  );
};

export default S38;

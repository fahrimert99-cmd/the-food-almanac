// Sahne 35 — toz ≈ 80 g taze mantar; kelime hatırlama/tanıma ve ruh hali sonuçları.
import React from "react";
import { IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Etiket, Not, VurguRozet } from "../kutuphane";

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

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGrup = K(1, "mushroom group");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(0, "powder")} capa={[1230, 590]} konum={[1640, 850]} metin="POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fresh oyster")} capa={[600, 560]} konum={[280, 860]} metin="FRESH OYSTER" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "80 grams")} vurgu="≈ 80 g" not="fresh mushrooms per portion" x={270} y={150} genislik={440} />
      <Not t={t} bas={tGrup} metin="MUSHROOM GROUP vs PLACEBO" x={1590} y={102} hiza="orta" genislik={560} boyut={28} agirlik={800} />
      <Kutu t={t} bas={K(1, "recalling")} x={1590} y={176} metin="BETTER WORD RECALL" ikon="onay" renk={RENK.yesil} />
      <Kutu t={t} bas={K(1, "recognizing")} x={1590} y={256} metin="BETTER RECOGNITION" ikon="onay" renk={RENK.yesil} />
      <Kutu t={t} bas={K(1, "mood")} x={1590} y={336} metin="STEADIER MOOD" ikon="onay" renk={RENK.yesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S35;

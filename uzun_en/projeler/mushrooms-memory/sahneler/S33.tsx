// Sahne 33 — 18 genç yetişkin, tek doz özüt: genel sonuç değişmedi.
import React from "react";
import { IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Etiket, VurguRozet } from "../kutuphane";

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

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "single dose")} capa={[700, 730]} konum={[300, 780]} metin="ONE DOSE" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "18")} vurgu="18" not="young adults" x={290} y={280} genislik={340} />
      <Kutu t={t} bas={K(1, "thinking")} x={1610} y={280} metin="THINKING: NO CHANGE" boyut={28} />
      <Kutu t={t} bas={K(1, "mood")} x={1610} y={390} metin="MOOD: NO CHANGE" boyut={28} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S33;

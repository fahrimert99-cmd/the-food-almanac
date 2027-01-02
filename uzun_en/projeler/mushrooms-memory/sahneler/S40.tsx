// Sahne 40 — 2024 derlemesi: 34 insan çalışması, çoğu anket; kesin sonuç zor.
import React from "react";
import { IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Not, VurguRozet } from "../kutuphane";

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

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])} />
      <VurguRozet t={t} bas={K(0, "34")} vurgu="34" not="human studies" x={240} y={200} genislik={340} />
      <Kutu t={t} bas={K(0, "mushrooms")} x={240} y={480} metin="MUSHROOMS" renk={RENK.yesil} />
      <Kutu t={t} bas={K(0, "mood")} x={240} y={570} metin="MOOD" renk={RENK.yesil} />
      <Kutu t={t} bas={K(0, "brain")} x={240} y={660} metin="BRAIN" renk={RENK.yesil} />
      <Kutu t={t} bas={K(0, "surveys")} bitis={K(1, "Their designs") - 0.2} x={1610} y={260} metin="MOSTLY SURVEYS" renk={RENK.altin} boyut={34} />
      <Not t={t} bas={K(0, "rather than trials")} bitis={K(1, "Their designs") - 0.2} metin="rather than trials" x={1610} y={310} hiza="orta" genislik={500} />
      <Kutu t={t} bas={K(1, "designs")} x={1610} y={170} metin="DESIGNS DIFFERED" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "doses")} x={1610} y={260} metin="DOSES DIFFERED" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "tests")} x={1610} y={350} metin="TESTS DIFFERED" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "firm conclusions")} x={1620} y={450} metin="FIRM ANSWERS: HARD" ikon="soru" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S40;

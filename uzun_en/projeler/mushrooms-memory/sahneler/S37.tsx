// Sahne 37 — tek öğünlük deneme (33 yaşlı yetişkin): sonuçlar karışık.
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

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "oyster mushroom")} capa={[720, 400]} konum={[300, 210]} metin="OYSTER MUSHROOM" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "33")} vurgu="33" not="older adults" x={230} y={370} genislik={320} />
      <Kutu t={t} bas={K(1, "memory")} x={1650} y={230} metin="MEMORY: MIXED" ikon="soru" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "thinking")} x={1650} y={330} metin="THINKING: MIXED" ikon="soru" renk={RENK.altin} />
      <Not t={t} bas={K(1, "no clear pattern")} metin="no clear pattern" x={1650} y={385} hiza="orta" genislik={420} />
      <Kutu t={t} bas={K(2, "One meal")} x={1650} y={480} metin="ONE MEAL" renk={RENK.lacivert} boyut={34} />
      <Not t={t} bas={K(2, "expect a change")} metin="not where to expect change" x={1700} y={522} hiza="orta" genislik={420} boyut={26} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S37;

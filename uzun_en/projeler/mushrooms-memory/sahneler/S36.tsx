// Sahne 36 — denemeyi bir sektör kuruluşu finanse etti; bağımsız tekrar gerekli.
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

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [30, 20, 1850], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "funded")} capa={[740, 540]} konum={[1010, 820]} metin="FUNDING" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "detail")} metin={b.satirlar[0]} x={1440} y={230} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Kutu t={t} bas={K(1, "Mushroom Council")} x={1440} y={390} metin="THE MUSHROOM COUNCIL" renk={RENK.altin} boyut={36} />
      <Not t={t} bas={K(1, "industry group")} metin={b.not!} x={1440} y={444} hiza="orta" genislik={700} boyut={36} />
      <Kutu t={t} bas={K(2, "wrong")} x={1440} y={600} metin="NOT AUTOMATICALLY WRONG" ikon="soru" />
      <Kutu t={t} bas={K(2, "independent")} x={1440} y={710} metin="INDEPENDENT REPEATS HELP" ikon="onay" renk={RENK.yesil} />
    </>
  );
};

export default S36;

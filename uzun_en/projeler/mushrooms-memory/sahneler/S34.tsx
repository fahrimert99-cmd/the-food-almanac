// Sahne 34 — daha yeni bir deneme: 80 yetişkin, istiridye mantarı tozu ya da plasebo, 12 hafta.
import React from "react";
import { IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Baslik, Not, VurguRozet } from "../kutuphane";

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

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t80 = K(1, "80 healthy");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])} />
      <Baslik t={t} bas={K(0, "newer trial")} bitis={t80 - 0.35} metin="A NEWER TRIAL" x={1450} y={430} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={t80} metin={b.satirlar[0]} x={1450} y={240} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "aged")} metin="healthy, aged 60 to 80" x={1450} y={312} hiza="orta" genislik={700} boyut={36} />
      <Kutu t={t} bas={K(1, "oyster")} x={1450} y={438} metin="OYSTER MUSHROOM POWDER" renk={RENK.yesil} />
      <Not t={t} bas={K(1, "or a")} metin="or" x={1450} y={478} hiza="orta" genislik={100} boyut={30} />
      <Kutu t={t} bas={K(1, "placebo")} x={1450} y={556} metin="PLACEBO" renk={RENK.gri} />
      <Kutu t={t} bas={K(1, "four times")} x={1450} y={650} metin="4 TIMES A WEEK" ikon="saat" renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "12 weeks")} vurgu={b.vurgu!} x={1450} y={720} genislik={440} boyut={92} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S34;

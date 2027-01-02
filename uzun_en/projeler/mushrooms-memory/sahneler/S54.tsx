// Sahne 54 — mağazadan al, yabani mantar toplama.
import React from "react";
import { ANTON, INTER, Baslik, Etiket, Ikon, IkonYol, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

// Simgeli bilgi hapı; x = merkez
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string;
  ikon?: "onay" | "carpi" | "soru" | "uyari" | "ok"; boyut?: number }> = ({ t, bas, bitis = 1e9, x, y, metin, renk, ikon, boyut = 34 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: a, display: "flex",
      alignItems: "center", gap: 16, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999,
      padding: ikon ? "10px 32px 10px 12px" : "12px 32px", fontFamily: INTER, fontWeight: 800, fontSize: boyut, letterSpacing: 1,
      color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
      {ikon && (
        <span style={{ width: boyut * 1.35, height: boyut * 1.35, borderRadius: "50%", background: renk, display: "flex",
          alignItems: "center", justifyContent: "center" }}><IkonYol ad={ikon} boyut={boyut * 0.85} renk="#fff" /></span>
      )}
      {metin}
    </div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPis = K(1, "Cooking");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(0, "wild ones")} capa={[820, 580]} konum={[940, 140]} metin="WILD MUSHROOMS" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "buy")} metin="BUY, DON'T" x={1500} y={230} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "do not forage")} metin="FORAGE" x={1500} y={385} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Cip t={t} bas={K(0, "store")} x={1500} y={510} metin="STORE OR REPUTABLE SELLER" renk={RENK.yesil} ikon="onay" boyut={32} />
      <Cip t={t} bas={tPis} x={1250} y={650} metin="COOKING" renk={RENK.mercan} ikon="carpi" boyut={28} />
      <Cip t={t} bas={K(1, "drying")} x={1500} y={650} metin="DRYING" renk={RENK.mercan} ikon="carpi" boyut={28} />
      <Cip t={t} bas={K(1, "freezing")} x={1755} y={650} metin="FREEZING" renk={RENK.mercan} ikon="carpi" boyut={28} />
      <Baslik t={t} bas={K(1, "does not")} metin="DOES NOT MAKE POISON SAFE" x={1500} y={790} boyut={56} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S54;

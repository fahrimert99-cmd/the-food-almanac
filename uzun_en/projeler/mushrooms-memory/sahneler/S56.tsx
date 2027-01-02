// Sahne 56 — hafıza değişiminde doktora git.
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

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 20, 1840])}>
        {/* kitaptaki karalama kapatılır */}
        <div style={{ position: "absolute", left: 346, top: 820, width: 62, height: 36, borderRadius: "50%",
          background: "radial-gradient(closest-side, #F1E6D8 70%, rgba(241,230,216,0))" }} />
        <Etiket t={t} bas={K(0, "doctor")} capa={[668, 660]} konum={[930, 880]} metin="YOUR DOCTOR" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "memory changes")} metin="MEMORY CHANGES?" x={1500} y={160} boyut={32} font="inter" hiza="orta" aralik={2} renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "see your")} metin="SEE YOUR DOCTOR" x={1500} y={270} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "Depression") - 0.1} metin="SOME CAUSES ARE TREATABLE" x={1500} y={425} boyut={32} font="inter" hiza="orta" aralik={1} renk={RENK.lacivert} />
      <Cip t={t} bas={K(1, "Depression")} x={1500} y={480} metin="DEPRESSION" renk={RENK.yesil} ikon="onay" />
      <Cip t={t} bas={K(1, "medicine reactions")} x={1500} y={590} metin="MEDICINE REACTIONS" renk={RENK.yesil} ikon="onay" />
      <Cip t={t} bas={K(2, "never delay")} x={1500} y={760} metin="DON'T DELAY THAT VISIT" renk={RENK.mercan} ikon="uyari" boyut={38} />
    </>
  );
};

export default S56;

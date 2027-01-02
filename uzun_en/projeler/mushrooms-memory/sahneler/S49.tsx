// Sahne 49 — gıda hap değildir: tabak ve kapsüller.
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

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHap = K(0, "pills"), tTest = K(2, "did not test");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(0, "Food")} capa={[470, 520]} konum={[230, 170]} metin="FOOD" renk={RENK.yesil} />
        <Etiket t={t} bas={tHap} capa={[940, 280]} konum={[1000, 140]} metin="PILLS" renk={RENK.mercan} />
        <Ikon t={t} bas={tTest} ad="carpi" x={940} y={290} boyut={130} zemin={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "are")} metin="FOOD IS NOT" x={1480} y={250} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not")} metin="A PILL" x={1480} y={390} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(1, "mushrooms as food")} x={1480} y={540} metin="STUDIES ASKED ABOUT FOOD" renk={RENK.yesil} ikon="onay" />
      <Cip t={t} bas={K(2, "capsules")} x={1480} y={660} metin="CAPSULES NOT TESTED" renk={RENK.mercan} ikon="carpi" />
      <Cip t={t} bas={K(2, "cannot be borrowed")} x={1480} y={780} metin="CAN'T BORROW TO SELL" renk={RENK.altin} ikon="uyari" />
    </>
  );
};

export default S49;

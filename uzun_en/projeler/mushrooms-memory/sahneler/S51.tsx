// Sahne 51 — kolay yollar: yumurta, çorba, et sosu.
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

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const y = K(1, "eggs"), c = K(1, "soup"), m = K(1, "meat sauce");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1830])}>
        <Etiket t={t} bas={y} capa={[380, 440]} konum={[290, 170]} metin="EGGS" renk={RENK.altin} />
        <Etiket t={t} bas={c} capa={[830, 340]} konum={[900, 100]} metin="SOUP" renk={RENK.yesil} />
        <Etiket t={t} bas={m} capa={[670, 730]} konum={[1070, 880]} metin="MEAT SAUCE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "make")} metin="EASY WAYS" x={1530} y={270} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(1, "Fold")} x={1530} y={420} metin="FOLD INTO EGGS" renk={RENK.altin} ikon="onay" boyut={36} />
      <Cip t={t} bas={K(1, "simmer")} x={1530} y={550} metin="SIMMER IN SOUP" renk={RENK.yesil} ikon="onay" boyut={36} />
      <Cip t={t} bas={K(1, "finely chopped")} x={1530} y={680} metin="CHOP INTO SAUCE" renk={RENK.mercan} ikon="onay" boyut={36} />
    </>
  );
};

export default S51;

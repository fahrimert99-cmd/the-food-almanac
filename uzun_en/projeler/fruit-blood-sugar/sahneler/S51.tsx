// Sahne 51 — adım 2: porsiyonu bil (15 g karbonhidrat).
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, ANTON, INTER, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Adım rozeti: beş adımlık dizi
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex",
      alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", color: "#fff",
      fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>
      <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

// Senkron hap
const Rozet: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        <Etiket t={t} bas={K(2, "small whole fruit")} capa={[470, 240]} konum={[230, 170]} metin="WHOLE FRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "berries")} capa={[560, 650]} konum={[180, 560]} metin="BERRIES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "melon")} capa={[710, 780]} konum={[1100, 880]} metin="MELON" renk={RENK.altin} />
      </Kamera>
      <Adim t={t} no={2} x={1330} y={120} />
      <Baslik t={t} bas={K(1, "portion")} metin="ONE SERVING" x={1500} y={270} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(2, "15")} vurgu="15 G" not="of carbohydrate" x={1500} y={345} genislik={400} />
      <Liste t={t} x={1220} y={590} aralik={96} boyut={34} isaret="onay" genislik={660} ogeler={[
        { bas: K(2, "one small"), metin: "1 small whole fruit" },
        { bas: K(2, "three quarters"), metin: "¾–1 cup berries or melon" },
        { bas: K(3, "lower carbohydrate"), metin: "Several are lower-carb picks", renk: RENK.altin },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(3, "American Diabetes")} />
    </>
  );
};

export default S51;

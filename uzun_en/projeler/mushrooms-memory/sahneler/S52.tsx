// Sahne 52 — hap düşünüyorsan eczacıya sor.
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

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGuv = K(1, "Safety data");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 15, 1840])}>
        {/* uydurma yazılı tabela kâğıtla, çekmece etiketleri boş plakayla kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={662} y={112} width={170} height={122} fill="#F7F5EE" />
          <polygon points="660,232 834,226 834,244 660,250" fill="#DCC7A6" />
          <line x1={660} y1={232} x2={834} y2={226} stroke="#3a302a" strokeWidth={4} />
          <g fill="#E9DDC8" stroke="#3a302a" strokeWidth={4}>
            <rect x={772} y={457} width={100} height={55} rx={3} />
            <rect x={874} y={455} width={82} height={50} rx={3} />
          </g>
          <g stroke="#3a302a" strokeWidth={4} strokeLinecap="round">
            <line x1={808} y1={485} x2={836} y2={485} />
            <line x1={901} y1={480} x2={929} y2={480} />
          </g>
        </svg>
        <Etiket t={t} bas={K(0, "pill")} capa={[840, 330]} konum={[1080, 160]} metin="A PILL?" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={tGuv} />
      <Baslik t={t} bas={K(0, "ask your")} metin="ASK YOUR" x={1500} y={260} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "pharmacist")} metin="PHARMACIST" x={1500} y={415} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(0, "several medicines")} x={1500} y={550} metin="SEVERAL MEDICINES?" renk={RENK.altin} ikon="soru" />
      <Cip t={t} bas={K(1, "lion's mane")} x={1500} y={700} metin="LION'S MANE SUPPLEMENTS" renk={RENK.lacivert} />
      <Cip t={t} bas={K(1, "limited")} x={1500} y={800} metin="LIMITED SAFETY DATA" renk={RENK.mercan} ikon="uyari" />
    </>
  );
};

export default S52;

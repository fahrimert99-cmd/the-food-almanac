// Sahne 53 — bildirilen yan etkiler ve tek vaka raporu.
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

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tVaka = K(1, "One case"), tDur = K(2, "Stop");
  const pK = eout(ilerle(t, tVaka, 0.5)) * sol(t, tDur - 0.2);
  const satir = (bas: number, metin: string, renk: string, boyut: number) => {
    const a = eout(ilerle(t, bas, 0.4));
    return <div style={{ opacity: a, transform: `translateY(${(1 - a) * 10}px)`, fontFamily: INTER, fontWeight: 800, fontSize: boyut,
      color: renk, marginTop: 8 }}>{metin}</div>;
  };
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "Small trials")} metin="SMALL TRIALS REPORTED" x={70} y={170} boyut={30} font="inter" aralik={3} renk={RENK.altin} />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <Cip t={t} bas={K(0, "stomach upset")} x={280} y={220} metin="STOMACH UPSET" renk={RENK.mercan} ikon="uyari" />
        <Cip t={t} bas={K(0, "nausea")} x={280} y={320} metin="NAUSEA" renk={RENK.mercan} ikon="uyari" />
        <Cip t={t} bas={K(0, "rash")} x={280} y={420} metin="RASH" renk={RENK.mercan} ikon="uyari" />
      </div>
      {pK > 0 && (
        <div style={{ position: "absolute", left: 1170, top: 130, width: 600, opacity: pK, background: RENK.kagitAcik,
          border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "18px 32px 26px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
          <div style={{ fontFamily: ANTON, fontSize: 58, color: RENK.lacivert }}>ONE CASE REPORT</div>
          {satir(K(1, "severe breathing"), "Severe breathing problem", RENK.mercan, 38)}
          {satir(K(1, "possibly"), "Possibly linked to lion's mane", RENK.murekkep, 32)}
        </div>
      )}
      <Baslik t={t} bas={tDur} metin="STOP." x={1470} y={210} boyut={140} hiza="orta" renk={RENK.mercan} />
      <Cip t={t} bas={K(2, "get help")} x={1470} y={310} metin="GET HELP IF YOU REACT" renk={RENK.mercan} ikon="uyari" boyut={36} />
    </>
  );
};

export default S53;

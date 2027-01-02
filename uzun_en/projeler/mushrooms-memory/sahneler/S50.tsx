// Sahne 50 — mantar tavada küçülür; konservede sodyuma bak.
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

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKonserve = K(1, "canned"), tNF = K(1, "Nutrition Facts"), tNa = K(1, "sodium");
  const cikis = tKonserve - 0.3;
  const pP = eout(ilerle(t, tKonserve - 0.3, 0.6));
  const pNa = eout(ilerle(t, tNa, 0.5));
  const [sc, al] = pop(t, tNF, 0.55);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "plenty more")} bitis={cikis} capa={[520, 470]} konum={[330, 250]} metin="START WITH PLENTY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "end up")} bitis={cikis} capa={[1280, 640]} konum={[1230, 920 - 40]} metin="END UP WITH LESS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "shrink")} bitis={cikis} metin="THEY SHRINK A LOT" x={960} y={170} boyut={96} hiza="orta" renk={RENK.lacivert} />
      {/* konserve: sağ panelde şematik besin tablosu (sayısız) */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 900, opacity: pP,
        background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(0.96)} 24%, ${kagit(0.99)} 100%)` }} />
      <Baslik t={t} bas={tKonserve} metin="CANNED ONES?" x={1500} y={200} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1240, top: 300, width: 520, opacity: al, transform: `scale(${sc})`, background: "#fff",
        border: `5px solid ${RENK.murekkep}`, borderRadius: 14, padding: "20px 28px 30px", boxShadow: "0 16px 36px rgba(48,40,34,0.24)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 60, color: RENK.murekkep, whiteSpace: "nowrap" }}>Nutrition Facts</div>
        <div style={{ height: 14, background: RENK.murekkep, margin: "6px 0 18px" }} />
        {[0, 1].map((i) => <div key={i} style={{ height: 16, width: i ? "60%" : "78%", background: "#D9D4C8", borderRadius: 8, marginBottom: 26 }} />)}
        <div style={{ position: "relative", padding: "12px 16px", fontFamily: INTER, fontWeight: 800, fontSize: 46, color: RENK.murekkep,
          border: `5px solid rgba(204,88,66,${pNa})`, borderRadius: 14, background: `rgba(184,134,43,${0.18 * pNa})` }}>Sodium</div>
        <div style={{ height: 16, width: "70%", background: "#D9D4C8", borderRadius: 8, marginTop: 24 }} />
      </div>
      <Cip t={t} bas={tNa + 0.15} x={1500} y={830} metin="CHECK SODIUM" renk={RENK.mercan} ikon="uyari" />
    </>
  );
};

export default S50;

// Sahne 55 — Poison Control numarası, söylendikçe belirir.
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

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const parcalar = [
    { m: "1", bas: K(0, "one, eight") }, { m: "-800", bas: K(0, "eight hundred") },
    { m: "-222", bas: K(0, "two two two") }, { m: "-1222", bas: K(0, "one two two two") },
  ];
  const [sc, al] = pop(t, parcalar[0].bas - 0.2, 0.55);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        {/* bozuk kadran rakamları sade delikli kadranla kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(610 616) rotate(20) scale(0.94 1)">
            <ellipse rx={88} ry={90} fill="#C9CBC4" stroke="#2f2b28" strokeWidth={5} />
            {Array.from({ length: 10 }, (_, i) => {
              const a = (i / 11) * Math.PI * 2 + 0.6;
              return <circle key={i} cx={Math.cos(a) * 64} cy={Math.sin(a) * 66} r={15} fill="#77766f" stroke="#2f2b28" strokeWidth={3} />;
            })}
            <circle r={40} fill="#EDEBE2" stroke="#2f2b28" strokeWidth={4} />
          </g>
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "poisonous mushroom")} metin="THINK SOMEONE ATE ONE?" x={1480} y={170} boyut={32} font="inter" hiza="orta" aralik={2} renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "Poison Control")} metin="POISON CONTROL" x={1480} y={290} boyut={118} hiza="orta" renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(0, "right away")} x={1480} y={385} metin="CALL RIGHT AWAY" renk={RENK.mercan} ikon="uyari" />
      <div style={{ position: "absolute", left: 1480, top: 510, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, display: "flex",
        background: RENK.lacivert, borderRadius: 30, padding: "14px 40px", fontFamily: ANTON, fontSize: 88, color: "#fff",
        whiteSpace: "nowrap", boxShadow: "0 12px 30px rgba(48,40,34,0.26)" }}>
        {parcalar.map((p) => <span key={p.m} style={{ opacity: 0.16 + 0.84 * eout(ilerle(t, p.bas, 0.3)) }}>{p.m}</span>)}
      </div>
      <Cip t={t} bas={K(1, "Do not wait")} x={1480} y={730} metin="DON'T WAIT FOR SYMPTOMS" renk={RENK.mercan} ikon="carpi" boyut={36} />
    </>
  );
};

export default S55;

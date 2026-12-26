// Sahne 21 — gözlemsel çalışma: defterin boş sağ sayfasına maddeler yazılır.
import React from "react";
import { BaslikBlok, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// senkron hap (x,y = merkez)
const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER,
      fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const maddeler = [
    { metin: "Self-chosen timing", bas: K(1, "chose when"), ikon: "saat" as const, renk: RENK.altin },
    { metin: "Relied on memory", bas: K(1, "relied on memory"), ikon: "soru" as const, renk: RENK.altin },
    { metin: "Shows a link", bas: K(2, "shows a link"), ikon: "onay" as const, renk: RENK.yesil },
    { metin: "Cannot prove cause", bas: K(2, "cannot prove"), ikon: "carpi" as const, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1840])}>
        <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1465} y={235} boyut={88} hiza="orta" />
        <Cip t={t} bas={K(0, "observational")} metin="OBSERVATIONAL STUDY" x={1465} y={420} />
        {maddeler.map((m, i) => {
          const p = eout(ilerle(t, m.bas, 0.5));
          return (
            <div key={m.metin} style={{ position: "absolute", left: 1220, top: 490 + i * 86, opacity: p, transform: `translateX(${(1 - p) * -30}px)`,
              display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: m.renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IkonYol ad={m.ikon} boyut={34} renk="#fff" />
              </div>
              <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.murekkep }}>{m.metin}</span>
            </div>
          );
        })}
        <Cip t={t} bas={K(3, "randomized trials")} metin="RANDOMIZED TRIALS NEEDED" x={1465} y={880} />
      </Kamera>
    </>
  );
};

export default S21;

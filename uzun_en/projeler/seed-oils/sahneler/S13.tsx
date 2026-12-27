// Sahne 13 — 2012 derlemesi: 15 rastgele deneme, belirteçlerde anlamlı artış yok.
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t15 = K(1, "15");
  const hap = (bas: number, y: number, metin: string, renk: string, boyut = 32) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1450, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 36px", fontFamily: INTER, fontWeight: 800,
        fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* görselin sağdaki keskin kenarı kâğıtla yumuşatılır */}
        <div style={{ position: "absolute", left: 915, top: 0, width: 1005, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 66px, ${kagit(1)} 100%)` }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2012")} />}
      <Baslik t={t} bas={K(0, "inflammation") - 0.1} bitis={t15 - 0.25} metin="INFLAMMATION ITSELF" x={1450} y={430} boyut={82} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={t15} metin={b.satirlar[0]} x={1450} y={180} boyut={124} renk={RENK.koyuYesil} hiza="orta" />
      {Array.from({ length: 15 }, (_, i) => {
        const [sc, al] = pop(t, K(1, "randomized") + i * 0.07, 0.4);
        return (
          <div key={i} style={{ position: "absolute", left: 1202 + (i % 5) * 104, top: 275 + Math.floor(i / 5) * 76, width: 80, height: 60,
            borderRadius: 12, background: RENK.lacivert, opacity: al, transform: `scale(${sc})`, display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24, color: "#fff" }}>{i + 1}</div>
        );
      })}
      <div style={{ position: "absolute", left: 1450, top: 510, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "healthy people"), 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: RENK.gri, whiteSpace: "nowrap" }}>IN HEALTHY PEOPLE</div>
      {hap(K(1, "no significant"), 580, "NO SIGNIFICANT RISE", RENK.yesil, 42)}
      {hap(K(1, "C-reactive"), 715, "C-REACTIVE PROTEIN", RENK.altin)}
      {hap(K(1, "ate more"), 825, "EVEN WITH MORE LINOLEIC ACID", RENK.lacivert, 28)}
    </>
  );
};

export default S13;

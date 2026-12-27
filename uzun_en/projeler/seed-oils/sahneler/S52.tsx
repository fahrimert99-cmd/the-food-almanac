// Sahne 52 — LDL düşer; kalp olayları azalma eğiliminde, uzun yaşam net değil.
import React from "react";
import { Baslik, Etiket, INTER, IkonYol, Kamera, RENK, kagit, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLdl = K(0, "lower"), tKars = K(0, "compared with");
  const aK = eout(ilerle(t, tKars, 0.5));
  const satirlar = [
    { bas: K(1, "Heart events"), sonuc: K(1, "tend to fall"), baslik: "HEART EVENTS", metin: "Tend to fall", renk: RENK.yesil, ikon: "onay" as const },
    { bas: K(1, "though trials"), sonuc: K(1, "not clearly shown"), baslik: "LONGER LIFE", metin: "Not clearly shown in trials", renk: RENK.altin, ikon: "soru" as const },
  ];
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 50, 1760])}>
        {/* görseldeki dikey dikiş izini örter */}
        <div style={{ position: "absolute", left: 915, top: 0, width: 1005, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 65px)` }} />
        <Etiket t={t} bas={K(0, "plant oils")} metin="LIQUID PLANT OILS" capa={[450, 310]} konum={[730, 210]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "butter")} metin="BUTTER" capa={[765, 690]} konum={[890, 540]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={tLdl} metin={s.meta.baslik?.satirlar[0] ?? "LOWER LDL"} x={1150} y={220} boyut={130} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1154, top: 312, opacity: aK, fontFamily: INTER, fontWeight: 700, fontSize: 36,
        color: RENK.lacivert }}>compared with butter and lard</div>
      {satirlar.map((r, i) => {
        const a = eout(ilerle(t, r.bas, 0.5));
        const [sc, al] = pop(t, r.sonuc, 0.5);
        return a > 0 ? (
          <div key={i} style={{ position: "absolute", left: 1150, top: 450 + i * 200, width: 700, opacity: a,
            transform: `translateX(${(1 - a) * 30}px)`, background: RENK.kagitAcik, border: `3px solid ${r.renk}`, borderRadius: 24,
            padding: "24px 28px", display: "flex", gap: 24, alignItems: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.14)" }}>
            <div style={{ width: 80, height: 80, flex: "none", borderRadius: "50%", background: r.renk, opacity: al, transform: `scale(${sc})`,
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IkonYol ad={r.ikon} boyut={48} renk="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.gri }}>{r.baslik}</div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, opacity: al, whiteSpace: "nowrap" }}>{r.metin}</div>
            </div>
          </div>
        ) : null;
      })}
    </>
  );
};

export default S52;

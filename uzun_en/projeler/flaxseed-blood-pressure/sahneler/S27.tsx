// Sahne 27 — neden işe yarayabilir: omega-3 yağı, bir enzimi yavaşlatabilir (temkinli dil).
import React from "react";
import { Baslik, Etiket, Hap, INTER, ANTON, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sF, aF] = pop(t, K(1, "follow up study"), 0.5);
  const adimlar = [
    { bas: K(2, "may slow"), ust: "MAY SLOW", ad: "AN ENZYME", renk: RENK.altin },
    { bas: K(2, "drug researchers"), ust: "TARGETED BY", ad: "DRUG RESEARCH", renk: RENK.lacivert },
    { bas: K(2, "lower blood pressure"), ust: "TO LOWER", ad: "BLOOD PRESSURE", renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "omega three")} capa={[720, 870]} konum={[290, 760]} metin="OMEGA-3 FAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "follow up study")} />}
      <Baslik t={t} bas={K(0, "Why")} metin="WHY MIGHT" x={70} y={290} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "work")} metin="IT WORK?" x={70} y={410} boyut={104} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 72, top: 500, transform: `scale(${sF})`, transformOrigin: "0 50%", opacity: aF }}>
        <Hap metin="SAME TRIAL, FOLLOW-UP" renk={RENK.yesil} boyut={24} />
      </div>
      {adimlar.map((a, i) => {
        const [sc, al] = pop(t, a.bas, 0.5);
        return (
          <React.Fragment key={a.ad}>
            {i > 0 && <div style={{ position: "absolute", left: 1600, top: 190 + i * 190 - 50, transform: "translateX(-50%)", opacity: al,
              fontFamily: ANTON, fontSize: 46, color: RENK.altin }}>↓</div>}
            <div style={{ position: "absolute", left: 1600, top: 190 + i * 190, width: 440, transform: `translateX(-50%) scale(${sc})`, opacity: al,
              textAlign: "center", padding: "14px 10px 18px", background: RENK.kagitAcik, border: `4px solid ${a.renk}`, borderRadius: 26,
              boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.altin }}>{a.ust}</div>
              <div style={{ fontFamily: ANTON, fontSize: 52, lineHeight: 1.15, color: a.renk }}>{a.ad}</div>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S27;

// Sahne 23 — plasebo etkisi: sağ boş kâğıtta yeni başlangıç → dikkat → daha iyi uyku akışı.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const adimlar = [
    { bas: K(1, "start"), m: "START SOMETHING NEW", renk: RENK.altin },
    { bas: K(1, "pay attention"), m: "PAY ATTENTION TO SLEEP", renk: RENK.altin },
    { bas: K(1, "sleep better"), m: "MAY SLEEP BETTER", renk: RENK.yesil },
  ];
  const [sc, al] = pop(t, K(1, "nothing to do"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "your sleep")} capa={[560, 640]} konum={[860, 900]} renk={RENK.altin} metin="SLEEP DIARY" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "powerful")} satirlar={s.meta.baslik!.satirlar} x={1545} y={180} boyut={104} hiza="orta" />
      {adimlar.map((a, i) => {
        const [s1, a1] = pop(t, a.bas, 0.5);
        const y = 420 + i * 140;
        return (
          <React.Fragment key={a.m}>
            {i > 0 && <div style={{ position: "absolute", left: 1545, top: y - 56, transform: "translateX(-50%)", opacity: a1,
              fontFamily: ANTON, fontSize: 40, color: RENK.altin }}>↓</div>}
            <div style={{ position: "absolute", left: 1545, top: y, transform: `translate(-50%,0) scale(${s1})`, opacity: a1, background: RENK.kagitAcik,
              border: `4px solid ${a.renk}`, borderRadius: 999, padding: "16px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 32,
              color: RENK.lacivert, whiteSpace: "nowrap" }}>{a.m}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 1545, top: 840, transform: `translate(-50%,0) scale(${sc})`, opacity: al, background: RENK.mercan,
        color: "#fff", borderRadius: 18, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 36, whiteSpace: "nowrap" }}>NOT FROM THE PILL</div>
    </>
  );
};

export default S23;

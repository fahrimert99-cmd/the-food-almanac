// Sahne 14 — yıkamanın bedeli: zenginleştirilmiş pirinçte demir ve B vitaminleri gider.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAd = K(3, "names");
  const [sc, al] = pop(t, K(0, "cost"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* sağ sapın kesik ucu kâğıda karışır */}
        <div style={{ position: "absolute", left: 870, top: 20, width: 190, height: 240,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 55%, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "white rice")} capa={[420, 340]} konum={[1120, 260]} bitis={tAd - 0.3} metin="WHITE RICE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "washes")} capa={[620, 700]} konum={[1150, 700]} bitis={tAd - 0.3} metin="WASHED AWAY" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, tAd - 0.3, 0.5))} genislik={860} />
      <div style={{ position: "absolute", left: 1500, top: 180, transform: `translate(-50%, -50%) scale(${sc})`,
        opacity: al * sol(t, K(1, "enriched") - 0.3), background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "12px 34px",
        fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 3, whiteSpace: "nowrap" }}>RINSING HAS A COST</div>
      <BaslikBlok t={t} bas={K(1, "enriched")} satirlar={b.satirlar} x={1520} y={170} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1520, top: 430, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, K(1, "iron"), 0.5)) * sol(t, tAd - 0.3),
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>+ IRON &amp; B VITAMINS</div>
      <Liste t={t} x={1340} y={420} aralik={100} boyut={42} isaret="nokta" genislik={480} ogeler={[
        { bas: K(3, "iron"), metin: "IRON", renk: RENK.altin },
        { bas: K(3, "folate"), metin: "FOLATE", renk: RENK.altin },
        { bas: K(3, "thiamine"), metin: "THIAMINE", renk: RENK.altin },
        { bas: K(3, "niacin"), metin: "NIACIN", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 1520, top: 860, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tAd, 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: RENK.gri, whiteSpace: "nowrap" }}>NAMED BY THE FDA</div>
    </>
  );
};

export default S14;

// Sahne 23 — karışık sonuçlar: iki deneme zıt yönde; her gün sürdürülebilen program.
import React from "react";
import { BaslikBlok, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Ikon, ANTON } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tZit = K(1, "opposite"), tSon = K(3, "Either");
  const denemeler = [
    { bas: tZit, ad: "DUTCH TRIAL", sonuc: "BEDTIME", renk: RENK.lacivert },
    { bas: K(1, "Georgetown"), ad: "GEORGETOWN", sonuc: "BEFORE BREAKFAST", renk: RENK.altin },
  ];
  const [sq, aq] = pop(t, K(0, "no clear"), 0.5);
  const [sk, ak] = pop(t, K(3, "schedule"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])} />
      <div style={{ position: "absolute", left: 1220, top: 380, width: 640, textAlign: "center", opacity: aq * sol(t, tZit - 0.3),
        transform: `scale(${sq})`, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 28, padding: "20px 0 26px",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 32 }}>QUALITY OF LIFE + SYMPTOMS</div>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 68, color: RENK.mercan }}>NO CLEAR CHANGE</div>
      </div>
      <BaslikBlok t={t} bas={tZit} satirlar={s.meta.baslik!.satirlar} x={1560} y={170} boyut={104} hiza="orta" bitis={tSon - 0.3} />
      {denemeler.map((d, i) => {
        const [sc, al] = pop(t, d.bas, 0.5);
        return (
          <div key={d.ad} style={{ position: "absolute", left: 1260, top: 420 + i * 180, width: 600, textAlign: "center",
            opacity: al * sol(t, tSon - 0.3), transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${d.renk}`,
            borderRadius: 26, padding: "10px 0 14px", fontFamily: INTER, fontWeight: 800 }}>
            <div style={{ fontSize: 26, letterSpacing: 4, color: RENK.gri }}>{d.ad}</div>
            <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 56, color: d.renk }}>{d.sonuc}</div>
          </div>
        );
      })}
      <Not t={t} bas={K(2, "don't agree")} metin="No agreement on the best time" x={1560} y={810} boyut={34} hiza="orta" genislik={700}
        agirlik={800} bitis={tSon - 0.3} />
      <Ikon t={t} bas={tSon + 0.2} ad="onay" x={1560} y={220} boyut={150} />
      <div style={{ position: "absolute", left: 1250, top: 360, width: 620, textAlign: "center", opacity: ak, transform: `scale(${sk})`,
        fontFamily: ANTON, fontSize: 96, lineHeight: 1.12, color: RENK.koyuYesil }}>A SCHEDULE YOU CAN KEEP</div>
      <Not t={t} bas={K(3, "every day")} metin="every day may matter most" x={1560} y={620} boyut={42} hiza="orta" genislik={700} agirlik={800} />
    </>
  );
};

export default S23;

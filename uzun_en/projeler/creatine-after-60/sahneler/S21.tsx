// Sahne 21 — asıl işi egzersiz yaptı: dambıllar etiketi + iki antrenmanlı grubun karşılaştırması.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLift = K(0, "heavy lifting"), tEx = K(1, "exercise");
  const tGap = K(2, "gap"), tCr = K(2, "training with creatine"), tPl = K(2, "training with placebo"), tSans = K(2, "could have been");
  const satirlar = [
    { bas: tCr, ad: "TRAINING + CREATINE", metin: "+19.9%", deger: 19.9, renk: RENK.mercan, y: 520 },
    { bas: tPl, ad: "TRAINING + PLACEBO", metin: "+15%", deger: 15, renk: RENK.koyuYesil, y: 660 },
  ];
  const [sc, al] = pop(t, tSans, 0.6);
  return (
    <>
      <Kamera gorsel="tam/21" sinirla={false} pencere={kameraYolu(t, s.sure, [90, 20, 1860], [105, 50, 1760])}>
        <Etiket t={t} bas={tLift} bitis={tEx - 0.1} capa={[640, 520]} konum={[420, 170]} metin="HEAVY LIFTING" renk={RENK.altin} />
        <Etiket t={t} bas={tEx} capa={[640, 520]} konum={[420, 170]} metin="THE EXERCISE" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tEx} satirlar={s.meta.baslik!.satirlar} x={1560} y={190} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1310, top: 440, opacity: eout(ilerle(t, tGap - 0.3, 0.5)), fontFamily: INTER,
        fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>LEG PRESS GAIN</div>
      {satirlar.map((o) => {
        const p = eout(ilerle(t, o.bas, 0.8));
        return (
          <div key={o.ad} style={{ position: "absolute", left: 1310, top: o.y - 30, opacity: eout(ilerle(t, o.bas, 0.3)) }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, whiteSpace: "nowrap" }}>{o.ad}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
              <div style={{ width: (o.deger / 19.9) * 390 * p, height: 48, borderRadius: 10, background: o.renk }} />
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: o.renk, whiteSpace: "nowrap" }}>{o.metin}</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1560, top: 800, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 22, padding: "16px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>GAP COULD BE CHANCE</div>
    </>
  );
};

export default S21;

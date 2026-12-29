// Sahne 49 — 12 haftalık deneme: düşük şeker riski.
import React from "react";
import { Etiket, INTER, KaynakEtiketi, Kamera, BaslikBlok, VurguRozet, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani, sol, kagit } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDeneme = K(0, "twelve week"), tKisi = K(0, "41 adults"), tGun = K(0, "two very low"), tIki = K(0, "doubled");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1780])}>
        {/* masanın sert sağ kenarı kâğıda yumuşakça karışır */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 990, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 124px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "low blood sugar")} metin="LOW BLOOD SUGAR" capa={[460, 370]} konum={[760, 250]} />
        <Etiket t={t} renk={RENK.lacivert} bas={tGun} metin="VERY LOW CALORIE" capa={[690, 660]} konum={[850, 860]} bitis={K(0, "even with")} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "about doubled") - 0.1} satirlar={s.meta.baslik!.satirlar} x={1450} y={240} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tIki} vurgu={s.meta.baslik!.vurgu!} not="the rate of low blood sugar" x={1450} y={430} genislik={480} boyut={150} renk={RENK.mercan} />
      {[{ bas: tDeneme, m: "12 WEEKS", y: 250 }, { bas: tKisi, m: "41 ADULTS · TYPE 2", y: 370 }, { bas: tGun, m: "2 DAYS A WEEK", y: 490 }].map((o) => {
        const a = eout(ilerle(t, o.bas, 0.5)) * sol(t, K(0, "about doubled") - 0.4);
        return (
          <div key={o.m} style={{ position: "absolute", left: 1450, top: o.y, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a,
            background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "14px 36px", whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>{o.m}</div>
        );
      })}
      {(() => {
        const a = eout(ilerle(t, K(0, "even with"), 0.5));
        return a > 0 ? (
          <div style={{ position: "absolute", left: 1450, top: 730, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a,
            background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>EVEN WITH LOWER DOSES</div>
        ) : null;
      })()}
    </>
  );
};

export default S49;

// Sahne 29 — öğünlere yaymak: üç tabak (sabah, öğle, akşam) + tek öğünde yaşlı/genç porsiyonu.
import React from "react";
import { ANTON, Baslik, CubukGrafik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYay = K(0, "Spreading"), tLab = K(1, "lab analysis"), tYasli = K(1, "older men"), tGenc = K(1, "younger men"), tOgun = K(1, "one meal");
  const pG = eout(ilerle(t, tYasli - 0.3, 0.6));
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={tYay} bitis={tYasli - 0.35} capa={[380, 640]} konum={[380, 800]} metin="MORNING" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "out")} bitis={tYasli - 0.35} capa={[960, 630]} konum={[960, 800]} metin="MIDDAY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "may")} bitis={tYasli - 0.35} capa={[1550, 630]} konum={[1550, 800]} metin="EVENING" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tYay + 0.2} bitis={tYasli - 0.35} metin="SPREAD IT OUT" x={960} y={230} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      {/* karşılaştırma kartı: sayı yok, yalnızca yön */}
      <div style={{ position: "absolute", inset: 0, background: RENK.kagit, opacity: 0.95 * pG }} />
      {pG > 0 && (
        <>
          <Baslik t={t} bas={tYasli} metin="SERVING NEEDED IN ONE MEAL" x={960} y={220} boyut={72} renk={RENK.lacivert} hiza="orta" />
          <CubukGrafik t={t} bas={tYasli} x={560} y={430} w={800} h={420} maks={1.15}
            cubuklar={[
              { etiket: "OLDER MEN", deger: 1, metin: "BIGGER", renk: RENK.koyuYesil, bas: K(1, "bigger") },
              { etiket: "YOUNGER MEN", deger: 0.62, metin: "SMALLER", renk: RENK.altin, bas: tGenc },
            ]} />
          <div style={{ position: "absolute", left: 1500, top: 830, opacity: eout(ilerle(t, tGenc, 0.5)), fontFamily: INTER, fontWeight: 800,
            fontSize: 22, letterSpacing: 2, color: RENK.altin, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "6px 18px" }}>ILLUSTRATIVE</div>
          <div style={{ position: "absolute", left: 960, top: 275, transform: "translateX(-50%)", whiteSpace: "nowrap",
            opacity: eout(ilerle(t, tOgun - 0.2, 0.5)), fontFamily: ANTON, fontSize: 44, color: RENK.altin }}>FOR THE MOST MUSCLE BUILDING</div>
        </>
      )}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tLab} />
    </>
  );
};

export default S29;

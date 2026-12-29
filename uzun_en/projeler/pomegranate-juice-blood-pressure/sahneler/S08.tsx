// Sahne 8 — üst sayı yaşla önem kazanır: 50 sonrası, damarlar sertleşir.
import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAha = K(1, "after age 50"), tClue = K(1, "better clue"), tArt = K(1, "arteries"), tStiff = K(1, "stiffen");
  const [sc, al] = pop(t, K(0, "top number"), 0.55);
  const aTop = al * sol(t, c[1].bas - 0.1);
  const aArt = eout(ilerle(t, tArt, 0.5));
  const pS = eout(ilerle(t, tStiff, 0.9));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        {/* kol cihazındaki anlamsız yazı örtülür */}
        <div style={{ position: "absolute", left: 737, top: 668, width: 58, height: 58, borderRadius: "50%", transform: "rotate(-30deg)",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #D8D9D4 55%, rgba(216,217,212,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "older")} bitis={tArt - 0.3} capa={[725, 620]} konum={[960, 420]} metin="BLOOD PRESSURE CUFF" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="American Heart Association" bas={K(1, "Heart Association")} />
      {aTop > 0 && (
        <div style={{ position: "absolute", left: 1500, top: 380, transform: `translate(-50%,0) scale(${sc})`, opacity: aTop,
          background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "18px 44px 22px", textAlign: "center",
          whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
          <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.1, color: RENK.koyuYesil }}>TOP NUMBER</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, opacity: eout(ilerle(t, K(0, "matters"), 0.4)) }}>
            matters especially with age</div>
        </div>
      )}
      <BaslikBlok t={t} bas={tAha} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={150} hiza="orta" />
      <Not t={t} bas={tAha + 0.5} metin={s.meta.baslik!.not!} x={1500} y={330} hiza="orta" boyut={42} genislik={700} />
      <Baslik t={t} bas={tClue} metin="THE BETTER CLUE" x={1500} y={480} boyut={66} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "heart disease")} metin="to heart disease risk, generally" x={1500} y={528} hiza="orta" boyut={34} genislik={700} />
      {/* damar şeması: önce esneyip genişler, sonra kalın ve sert kalır */}
      {aArt > 0 && (() => {
        const esne = Math.sin(Math.max(0, t - tArt) * 7) * 22 * (1 - pS);
        const h = 130 + esne;
        return (
          <div style={{ opacity: aArt }}>
            <div style={{ position: "absolute", left: 1260, width: 480, top: 735 - h / 2, height: h, boxSizing: "border-box",
              borderRadius: 40, background: "#F4CFC6", border: `${18 + 22 * pS}px solid ${pS > 0.5 ? "#9C4637" : RENK.mercan}` }} />
            <div style={{ position: "absolute", left: 1500, top: 832, transform: "translateX(-50%)", fontFamily: INTER, fontWeight: 700,
              fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
          </div>
        );
      })()}
      <Baslik t={t} bas={tStiff} metin="ARTERIES STIFFEN WITH AGE" x={1500} y={905} boyut={46} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S08;

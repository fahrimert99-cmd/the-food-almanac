// Sahne 56 — kapanış: ne aldığını say, hedefe çoğunlukla yemekle ulaş, hareket et, tarama sor.
import React from "react";
import { AdimAkisi, Etiket, INTER, Kamera, RENK, SP, ANTON, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Serit: React.FC<{ t: number; bas: number; bitis?: number; metin: string; y: number; renk?: string; boyut?: number }> =
  ({ t, bas, bitis = 1e9, metin, y, renk = RENK.lacivert, boyut = 58 }) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 810, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, bitis),
        whiteSpace: "nowrap", fontFamily: ANTON, fontSize: boyut, color: renk, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`,
        borderRadius: 22, padding: "4px 30px", boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>{metin}</div>
    );
  };

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSut = K(2, "Milk"), tEv = K(3, "If you care");
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(1, "from food")} bitis={tSut - 0.15} capa={[960, 440]} konum={[870, 120]} metin="MOSTLY FROM FOOD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "stay active")} bitis={tEv - 0.15} capa={[1430, 920]} konum={[1700, 720]} metin="STAY ACTIVE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tSut} capa={[610, 300]} konum={[250, 180]} metin="ONE GOOD OPTION" renk={RENK.altin} />
      </Kamera>
      <Serit t={t} bas={K(0, "count")} bitis={K(1, "Aim") - 0.1} metin="COUNT WHAT YOU GET" y={705} />
      <Serit t={t} bas={K(1, "calcium target")} bitis={tSut - 0.15} metin="YOUR CALCIUM TARGET" y={665} renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, tSut - 0.15) }}>
        <AdimAkisi t={t} x={810} y={820} boyut={28} numarali={false} adimlar={[
          { bas: K(1, "ask about"), metin: "ASK ABOUT SCREENING", renk: RENK.altin },
        ]} />
      </div>
      <Serit t={t} bas={K(2, "not a requirement")} bitis={tEv - 0.15} metin="NOT A REQUIREMENT" y={720} />
      <Serit t={t} bas={K(3, "care home")} metin="IN A CARE HOME?" y={665} />
      <Serit t={t} bas={K(3, "on the menu")} metin="ASK WHAT'S ON THE MENU" y={780} renk={RENK.koyuYesil} boyut={50} />
    </>
  );
};

export default S56;

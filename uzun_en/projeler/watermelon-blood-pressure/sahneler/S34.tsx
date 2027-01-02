// Sahne 34 — çeşide ve yetiştiği yere göre değişir
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, eout, Etiket, ilerle, kagit, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, Ortu, RENK, SP, sol } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAn = K(2, "In another");
  const pOrtu = eout(ilerle(t, tAn + 0.15, 0.5));
  const bitis = tAn + 0.3;
  const tSome = K(1, "Some");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1790])}>
        {/* sağ alttaki imza kalıntısı */}
        <div style={{ position: "absolute", left: 1710, top: 960, width: 220, height: 110,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "variety")} bitis={tSome} capa={[620, 250]} konum={[620, 522]} metin="VARIETY" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "where")} bitis={tSome} capa={[1240, 250]} konum={[1240, 522]} metin="WHERE IT GREW" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "more")} bitis={bitis} capa={[1060, 760]} konum={[1060, 522]} metin="SOME MORE" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "less") - 0.15} bitis={bitis} capa={[1500, 760]} konum={[1600, 522]} metin="SOME LESS" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      {t < bitis + 0.4 && (
        <div style={{ opacity: sol(t, bitis) }}>
          <AbsoluteFill>
            <Estimate t={t} bas={K(0, "estimate")} />
          </AbsoluteFill>
        </div>
      )}
      <Ortu a={0.95 * pOrtu} />
      {t >= tAn + 0.15 && (
        <>
          <KaynakEtiketi t={t} bas={tAn} metin="Davis et al. · HortScience · 2011" />
          <Baslik t={t} bas={tAn + 0.2} metin="ANOTHER STUDY" x={960} y={190} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
          <Baslik t={t} bas={K(2, "two growing")} metin="averages from two growing sites" x={960} y={280} boyut={36} renk={RENK.lacivert} hiza="orta" font="inter" />
          <CubukGrafik t={t} bas={K(2, "averages")} x={500} y={460} w={920} h={370} maks={500} birimEtiketi="mg citrulline per cup"
            cubuklar={[
              { etiket: "ONE SITE", deger: 250, metin: "~250", renk: RENK.yesil, bas: K(2, "250") },
              { etiket: "ANOTHER SITE", deger: 470, metin: "~470", renk: RENK.koyuYesil, bas: K(2, "470") },
            ]} />
        </>
      )}
    </>
  );
};

// "tahmin" damgası
const Estimate: React.FC<{ t: number; bas: number }> = ({ t, bas }) => {
  const p = eout(ilerle(t, bas, 0.4));
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 960, top: 990 - 90, opacity: p, transform: `translate(-50%, -50%) scale(${1.25 - 0.25 * p}) rotate(-3deg)`,
      border: `5px solid ${RENK.mercan}`, borderRadius: 16, background: "#FCF8EC", padding: "2px 30px", whiteSpace: "nowrap",
      fontFamily: ANTON, fontSize: 54, color: RENK.mercan }}>~300 MG = ESTIMATE</div>
  );
};
export default S34;

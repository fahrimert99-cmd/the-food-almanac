import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, INTER, ANTON, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// Merkezden konumlanan, zamanlı hap
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

// Meyan çayı ve bitki karışımları; kelime içindekiler listesinin altlarında (temsili liste).
const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const l = K(2, "The word") - 0.2;
  const aL = eout(ilerle(t, l, 0.5));
  const vurgu = eout(ilerle(t, K(2, "far down") - 0.05, 0.6));
  const cubuk = [300, 250, 330, 220, 280];
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "drink")} bitis={K(1, "Licorice")} capa={[330, 420]} konum={[260, 140]} renk={RENK.altin} metin="THE DRINK" />
        <Etiket t={t} bas={K(1, "root")} capa={[650, 385]} konum={[960, 140]} renk={RENK.altin} metin="LICORICE ROOT" />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Licorice")} bitis={l} satirlar={s.meta.baslik!.satirlar} x={1500} y={300} boyut={124} hiza="orta" />
      <H t={t} bas={K(1, "herbal blends")} bitis={l} metin="MANY HERBAL BLENDS TOO" x={1500} y={620} />
      <H t={t} bas={K(1, "carry glycyrrhizin")} bitis={l} metin="CAN CARRY GLYCYRRHIZIN" x={1500} y={710} />
      {t > l && (
        <div style={{ position: "absolute", left: 1240, top: 180, width: 560, height: 700, opacity: aL * sol(t, 99), background: "#FCF8EC",
          border: `4px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 14px 32px rgba(48,40,34,0.2)", transform: `translateY(${(1 - aL) * 20}px)` }}>
          <div style={{ fontFamily: ANTON, fontSize: 58, color: RENK.lacivert, padding: "24px 44px 0" }}>INGREDIENTS</div>
          {cubuk.map((w, i) => (
            <div key={i} style={{ position: "absolute", left: 44, top: 150 + i * 72, width: w, height: 22, borderRadius: 11, background: RENK.lacivert, opacity: 0.2 }} />
          ))}
          <div style={{ position: "absolute", left: 30, top: 510, height: 76, width: 500 * vurgu, borderRadius: 16, background: RENK.altin, opacity: 0.35 }} />
          <div style={{ position: "absolute", left: 44, top: 521, fontFamily: INTER, fontWeight: 800, fontSize: 42, color: RENK.lacivert,
            opacity: eout(ilerle(t, K(2, "licorice"), 0.4)) }}>licorice</div>
          <div style={{ position: "absolute", left: 44, bottom: 24, fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </div>
      )}
    </>
  );
};
export default S37;

// Sahne 33 — çok tatlı kap da sade kap da aynı cümleyi taşıyabilir; sırada raf.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, ilerle, eout } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSent = K(0, "same sentence"), tNext = K(1, "Coming up"), tRaf = K(1, "grocery shelf");
  const [sc, al] = pop(t, tSent, 0.55);
  const pC = eout(ilerle(t, tSent + 0.2, 0.6));
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "very sweet")} capa={[1330, 420]} konum={[1660, 500]} metin="VERY SWEET" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "plain one")} capa={[640, 740]} konum={[260, 680]} metin="PLAIN" renk={RENK.yesil} />
      </Kamera>
      {/* iki kaba giden ortak cümle */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pC }}>
        <path d="M 640 205 C 690 300 690 420 690 520" fill="none" stroke={RENK.altin} strokeWidth={5} strokeDasharray="14 10" />
        <path d="M 785 155 C 930 150 960 230 1035 265" fill="none" stroke={RENK.altin} strokeWidth={5} strokeDasharray="14 10" />
        <circle cx={690} cy={524} r={10} fill={RENK.altin} />
        <circle cx={1035} cy={265} r={10} fill={RENK.altin} />
      </svg>
      <div style={{ position: "absolute", left: 500, top: 100, width: 560, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 24, padding: "14px 20px 18px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 4, color: RENK.altin }}>SAME SENTENCE</div>
        <div style={{ fontFamily: ANTON, fontSize: 44, lineHeight: 1.15, color: RENK.lacivert }}>"MAY REDUCE THE RISK"</div>
      </div>
      <Baslik t={t} bas={tNext} metin="COMING UP:" x={60} y={350} boyut={30} renk={RENK.altin} font="inter" aralik={5} />
      <Baslik t={t} bas={tRaf} metin="THE GROCERY" x={56} y={430} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={tRaf + 0.15} metin="SHELF" x={56} y={520} boyut={70} renk={RENK.koyuYesil} />
    </>
  );
};

export default S33;

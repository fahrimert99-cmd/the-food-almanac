// Sahne 9 — ilginç bir şey, ayrı bir soru, şişedeki ayrıntı.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tQ = K(1, "Whether"), tSon = K(2, "In the practical");
  const aKart = eout(ilerle(t, tQ - 0.2, 0.6));
  const aS1 = sol(t, tSon - 0.1);
  const [sq, aq] = pop(t, K(1, "studies in people"), 0.5);
  const [sd, ad] = pop(t, K(2, "shopping detail"), 0.5);
  const [sb, ab] = pop(t, K(2, "lion's mane"), 0.6);
  const aSise = eout(ilerle(t, K(2, "bottle") - 0.1, 0.5));
  const orta: React.CSSProperties = { position: "absolute", left: 0, right: 0, display: "flex", justifyContent: "center" };
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "mushrooms")} capa={[720, 330]} konum={[330, 235]} metin="MUSHROOMS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "unusual") - 0.1} bitis={tQ - 0.1} metin="SOMETHING UNUSUAL" x={960} y={110} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      {aKart > 0 && (
        <div style={{ position: "absolute", left: 1290, top: 170, width: 590, height: 720, opacity: aKart, borderRadius: 34,
          background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, boxShadow: "0 16px 40px rgba(48,40,34,0.22)",
          transform: `translateX(${(1 - aKart) * 50}px)` }} />
      )}
      {/* ikinci cümle: ayrı soru */}
      <Baslik t={t} bas={K(1, "aging") - 0.1} bitis={tSon - 0.1} metin="AGING MEMORY?" x={1585} y={340} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "separate")} bitis={tSon - 0.1} metin="A SEPARATE QUESTION" x={1585} y={450} boyut={50} hiza="orta" renk={RENK.altin} />
      <div style={{ position: "absolute", left: 1290, width: 590, top: 590, display: "flex", justifyContent: "center", opacity: aq * aS1, transform: `scale(${sq})` }}>
        <Hap metin="STUDIES IN PEOPLE" renk={RENK.yesil} boyut={32} />
      </div>
      {/* üçüncü cümle: şişedeki ayrıntı */}
      <div style={{ position: "absolute", left: 1290, width: 590, top: 215, display: "flex", justifyContent: "center", opacity: ad, transform: `scale(${sd})` }}>
        <Hap metin="SHOPPING DETAIL" renk={RENK.altin} boyut={32} />
      </div>
      {ab > 0 && (
        <svg width={260} height={380} viewBox="0 0 260 380" style={{ position: "absolute", left: 1455, top: 320, opacity: ab, transform: `scale(${sb})` }}>
          <rect x={70} y={10} width={120} height={60} rx={12} fill={RENK.lacivert} />
          <rect x={90} y={70} width={80} height={30} fill="#C9A66B" />
          <rect x={30} y={95} width={200} height={275} rx={38} fill="#C9A66B" stroke={RENK.lacivert} strokeWidth={6} />
          <rect x={30} y={170} width={200} height={130} fill="#F6F3EC" stroke={RENK.lacivert} strokeWidth={5} />
          <path d="M85 235 Q130 170 175 235 Z M118 235 h24 v40 h-24 Z" fill={RENK.koyuYesil} />
        </svg>
      )}
      <div style={{ ...orta, left: 1290, right: 40, top: 750, opacity: aSise, fontFamily: ANTON, fontSize: 72, color: RENK.koyuYesil }}>LION'S MANE</div>
      <div style={{ ...orta, left: 1290, right: 40, top: 838, opacity: aSise, fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>IN A BOTTLE</div>
    </>
  );
};

export default S09;

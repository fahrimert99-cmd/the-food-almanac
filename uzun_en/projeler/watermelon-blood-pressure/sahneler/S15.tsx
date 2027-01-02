import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, ANTON, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tH = K(1, "headline number"), tM = K(1, "moved"), tP = K(1, "plate");
  const [sn, an] = pop(t, tH, 0.5);
  const pOk = eout(ilerle(t, tM, 0.8));
  const [sx, ax] = pop(t, tP, 0.5);
  const [se, ae] = pop(t, K(0, "not the same"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* cetveldeki bozuk rakamlar ahşap rengiyle kapatılır */}
        <div style={{ position: "absolute", left: 808, top: 930, width: 150, height: 90, background: "#e0cfa8", boxShadow: "0 0 8px 5px #e0cfa8" }} />
        <Etiket t={t} bas={K(0, "capsule")} capa={[1040, 760]} konum={[1250, 590]} renk={RENK.lacivert} metin="CAPSULE" bitis={tH - 0.3} />
        <Etiket t={t} bas={K(0, "amino acids")} capa={[1170, 800]} konum={[1420, 800]} renk={RENK.lacivert} metin="TWO AMINO ACIDS" bitis={tH - 0.3} />
        <Etiket t={t} bas={K(0, "bowl of fruit")} capa={[360, 320]} konum={[330, 140]} renk={RENK.lacivert} metin="BOWL OF FRUIT" />
      </Kamera>
      <Baslik t={t} bas={0.3} metin="CAPSULES" x={1450} y={180} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not the same")} metin="ARE NOT FRUIT" x={1450} y={310} boyut={104} hiza="orta" renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1450, top: 390, transform: `translate(-50%,0) scale(${se})`, opacity: ae,
        fontFamily: INTER, fontWeight: 800, fontSize: 120, color: RENK.altin }}>≠</div>
      <div style={{ position: "absolute", left: 1380, top: 580, width: 440, boxSizing: "border-box", textAlign: "center", opacity: an,
        transform: `scale(${sn})`, background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 28, padding: "8px 16px 20px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 110, lineHeight: 1.2, color: RENK.koyuYesil }}>–10</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>headline: citrulline + arginine</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {pOk > 0 && <path d="M 1360 680 C 1180 560 960 600 830 520" fill="none" stroke={RENK.mercan} strokeWidth={10} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pOk} />}
        <g opacity={ax} transform={`translate(1095 590) scale(${sx})`}>
          <circle r={46} fill={RENK.mercan} />
          <path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
};

export default S15;

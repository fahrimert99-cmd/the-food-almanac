// Sahne 16 — ileride anlatılacak takas: tatlı çörek yerine mi, üstüne mi badem?
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSwap = K(0, "one swap");
  const pOk = einout(ilerle(t, tSwap, 0.8));
  const [sp, ap] = pop(t, K(0, "Later"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        {/* tabaklar arasındaki takas okları */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g fill="none" stroke={RENK.altin} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={eout(pOk * 4)}>
            <path d="M 905 500 Q 1030 400 1155 500" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pOk} />
            <path d="M 1155 740 Q 1030 840 905 740" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pOk} />
            {pOk > 0.95 && <><path d="M 1112 496 L 1155 500 L 1150 457" /><path d="M 948 744 L 905 740 L 910 783" /></>}
          </g>
        </svg>
        <Ikon t={t} bas={K(0, "decides")} ad="soru" x={1030} y={620} boyut={130} zemin={RENK.altin} />
        <Etiket t={t} bas={K(0, "daily almonds")} capa={[1400, 540]} konum={[1570, 330]} metin="DAILY ALMONDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "calories")} capa={[540, 470]} konum={[330, 300]} metin="OR EXTRA CALORIES?" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 100, transform: `translate(-50%, 0) scale(${sp})`, opacity: ap, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
        fontSize: 26, letterSpacing: 4 }}>LATER: THE PRACTICAL PART</div>
      <Baslik t={t} bas={tSwap} metin="ONE SWAP" x={960} y={250} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 850, textAlign: "center", fontFamily: ANTON, fontSize: 60,
        color: RENK.lacivert, opacity: eout(ilerle(t, K(0, "help or"), 0.5)) }}>HELP, OR SIMPLY ADD?</div>
    </>
  );
};

export default S16;

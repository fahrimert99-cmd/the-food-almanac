// Sahne 46 — renk mikrop hakkında bilgi vermez; en kalın yerde termometre.
import React from "react";
import { BaslikBlok, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tGold = K(0, "golden color"), tGerm = K(0, "germs"), tTherm = K(1, "food thermometer"), tThick = K(1, "thickest");
  const tOut = K(1, "brown the outside"), tMid = K(1, "middle is done"), tTimes = K(2, "cooking times"), tSame = K(2, "safe inside");
  const bit0 = c[1].bas - 0.1, bit1 = K(2, "another") + 0.2;
  const pD = eout(ilerle(t, tOut, 0.6)) * sol(t, bit1);
  const pM = eout(ilerle(t, tMid, 0.5));
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {/* termometredeki sahte işaretler metal rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={257} y1={171} x2={384} y2={312} stroke="#d8d8d0" strokeWidth={23} strokeLinecap="round" />
          <line x1={262} y1={172} x2={386} y2={309} stroke="#f1f0ea" strokeWidth={6} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={tThick} capa={[610, 500]} konum={[960, 830]} metin="THICKEST PART" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tGold} bitis={bit0} satirlar={["GOLDEN COLOR"]} x={1500} y={330} boyut={100} hiza="orta" renkler={[RENK.altin]} />
      <Baslik t={t} bas={tGerm - 0.3} bitis={bit0} metin="SAYS LITTLE ABOUT GERMS" x={1500} y={450} boyut={56} renk={RENK.lacivert} hiza="orta" />
      <BaslikBlok t={t} bas={tTherm} satirlar={s.meta.baslik!.satirlar} x={1500} y={200} boyut={100} hiza="orta" />
      {/* şema: dışı kızarmış, ortası henüz pişmemiş */}
      {pD > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pD }}>
          <ellipse cx={1500} cy={610} rx={230} ry={165} fill="#A9682E" />
          <ellipse cx={1500} cy={610} rx={195} ry={132} fill="#F0D9B0" />
          <ellipse cx={1500} cy={610} rx={105} ry={70} fill="#E59A8C" opacity={pM} />
          <text x={1500} y={832} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, letterSpacing: 4, fill: "#6E6E78" }}>ILLUSTRATIVE</text>
          <text x={1500} y={430} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: "#7A4A1E" }}>BROWNED OUTSIDE</text>
          <text x={1500} y={620} textAnchor="middle" opacity={pM} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: "#1B2A41" }}>NOT DONE</text>
        </svg>
      )}
      <Not t={t} bas={tTimes} metin="Cooking times vary by machine" x={1500} y={868} hiza="orta" genislik={700} boyut={40} />
      <Baslik t={t} bas={tSame} metin="SAFE TEMPERATURE" x={1500} y={620} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tSame + 0.3} metin="STAYS THE SAME" x={1500} y={720} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S46;

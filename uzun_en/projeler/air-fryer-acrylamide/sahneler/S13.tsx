// Sahne 13 — kan şekeri farkı yok; nişasta tabakta kalır.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSeker = K(0, "Blood sugar"), tIns = K(0, "insulin"), tAyni = K(0, "not meaningfully");
  const tPat = K(1, "still a potato"), tPor = K(1, "portion size"), tYag = K(2, "removes much"), tNis = K(2, "starch");
  const bit = K(1, "A fry") - 0.1;
  const [sc, al] = pop(t, tAyni, 0.5);
  const a = al * (1 - eout(ilerle(t, bit, 0.4)));
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1810])}>
        {/* kapaktaki sahte yazı örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="1327,191 1401,203 1397,222 1323,208" fill="#d8d6cc" />
        </svg>
        <Etiket t={t} bas={tPat} bitis={tYag - 0.2} capa={[510, 690]} konum={[380, 540]} metin="STILL A POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={tYag} capa={[1180, 520]} konum={[960, 420]} metin="MUCH LESS OIL" renk={RENK.yesil} />
        <Etiket t={t} bas={tNis} capa={[760, 760]} konum={[640, 540]} metin="STARCH REMAINS" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={120} y={190} aralik={110} boyut={52} isaret="nokta" ogeler={[
        { bas: tSeker, metin: "Blood sugar", renk: RENK.altin, bitis: bit }, { bas: tIns, metin: "Insulin", renk: RENK.altin, bitis: bit }]} />
      <div style={{ position: "absolute", left: 120, top: 420, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: a, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 24, padding: "16px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, color: RENK.lacivert }}>≈ NO MEANINGFUL DIFFERENCE</div>
      <BaslikBlok t={t} bas={tPor} satirlar={["PORTION SIZE", "STILL COUNTS"]} x={80} y={180} boyut={112} />
    </>
  );
};

export default S13;

// Sahne 34 — paketli ve hızlı yiyecekler: nişasta, tuz, şeker de yüksek; yalnızca yağ değil.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, Not, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        <Etiket t={t} bas={K(0, "chips")} bitis={t3} capa={[190, 700]} konum={[220, 340]} metin="CHIPS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "crackers")} bitis={t3} capa={[300, 800]} konum={[180, 940 - 40]} metin="CRACKERS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "baked sweets")} bitis={t3} capa={[820, 790]} konum={[1020, 900]} metin="BAKED SWEETS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fast food")} bitis={t3} capa={[850, 400]} konum={[1010, 230]} metin="FAST FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "than the oil")} capa={[440, 270]} konum={[190, 200]} metin="THE OIL" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1240, top: 250, opacity: pop(t, c[1].bas, 0.5)[1] * sol(t, t3 - 0.2), fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>OFTEN ALSO HIGH IN</div>
      <Liste t={t} x={1240} y={320} aralik={100} boyut={44} isaret="nokta" genislik={620} ogeler={[
        { bas: K(1, "refined starch"), metin: "REFINED STARCH", renk: RENK.mercan, bitis: t3 - 0.2 },
        { bas: K(1, "salt"), metin: "SALT", renk: RENK.mercan, bitis: t3 - 0.2 },
        { bas: K(1, "sugar"), metin: "SUGAR", renk: RENK.mercan, bitis: t3 - 0.2 },
      ]} />
      <BaslikBlok t={t} bas={K(2, "change far more")} satirlar={s.meta.baslik!.satirlar} x={1470} y={440} boyut={140} hiza="orta" />
      <Not t={t} bas={K(2, "than the oil")} metin="Cut them out, and much more changes" x={1470} y={710} hiza="orta" boyut={32} genislik={640} />
    </>
  );
};

export default S34;

// Sahne 44 — eklenen mineraller ve açlık insülini bulgusu.
import React from "react";
import { Baslik, Etiket, Hap, INTER, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = s.cumleler[1].bas - 0.35;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [70, 0, 1840], [100, 0, 1800])}>
        <Etiket t={t} bas={K(0, "powders")} bitis={gec} capa={[800, 470]} konum={[770, 170]} metin="SOME POWDERS ADD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whey")} capa={[800, 470]} konum={[770, 170]} metin="WHEY" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} taraf="sol" genislik={640} />
      <Liste t={t} x={70} y={270} aralik={100} boyut={36} isaret="nokta" genislik={500} ogeler={[
        { bas: K(0, "phosphorus"), bitis: gec, metin: "PHOSPHORUS", renk: RENK.altin },
        { bas: K(0, "potassium"), bitis: gec, metin: "POTASSIUM", renk: RENK.altin },
        { bas: K(0, "sodium"), bitis: gec, metin: "SODIUM", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "problem")} bitis={gec} metin="A problem for damaged kidneys" x={70} y={600} boyut={38} genislik={430} renk={RENK.mercan} agirlik={800} />
      <Baslik t={t} bas={K(1, "2025 review")} metin="2025 REVIEW" x={70} y={280} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "fasting insulin")} metin="FASTING INSULIN" x={70} y={410} boyut={58} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "rise")} metin="ROSE WITH WHEY" x={70} y={490} boyut={58} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 70, top: 590, opacity: eout(ilerle(t, K(1, "needs longer study"), 0.5)) }}>
        <Hap metin="NEEDS LONGER STUDY" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S44;

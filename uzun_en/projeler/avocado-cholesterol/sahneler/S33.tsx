// Sahne 33 — değişmeyen diyetin üstüne avokado: etki küçük.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, kagit } from "../kutuphane";

// görsel kenarlarını kâğıda yumuşatır (dikiş izi kalmasın)
const Kenar: React.FC = () => (
  <>
    {["right", "left", "bottom", "top"].map((y) => (
      <div key={y} style={{ position: "absolute", left: -2, top: -2, width: 1924, height: 1084,
        background: `linear-gradient(to ${y}, ${kagit(1)} 0px, ${kagit(0)} 90px)` }} />
    ))}
  </>
);

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.2, t3 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/33" sinirla={false} pencere={kameraYolu(t, s.sure, [0, -130, 2330], [10, -115, 2290])}>
        <Kenar />
        <Etiket t={t} bas={K(0, "avocado")} capa={[900, 240]} konum={[360, 120]} metin="AVOCADO ON TOP" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "unchanged diet")} capa={[560, 700]} konum={[330, 1010]} metin="SAME DIET" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "changes much less") - 0.3, 0.5))} genislik={660} />
      <BaslikBlok t={t} bas={K(0, "changes much less")} bitis={t2} satirlar={["MUCH LESS", "CHANGE"]} x={1860} y={420} boyut={84} hiza="sag" />
      <div style={{ opacity: sol(t, t3) }}>
        <BaslikBlok t={t} bas={K(1, "six-month trial")} satirlar={["SIX-MONTH", "TRIAL"]} x={1860} y={300} boyut={84} hiza="sag" />
        <Liste t={t} ogeler={[{ bas: K(1, "nobody"), metin: "Nothing taken out", renk: RENK.mercan }]} x={1420} y={520} boyut={34} genislik={480} isaret="carpi" />
      </div>
      <BaslikBlok t={t} bas={K(2, "one reason")} satirlar={["ONE POSSIBLE", "REASON"]} x={1860} y={300} boyut={72} hiza="sag" />
      <Not t={t} bas={K(2, "drop was so small")} metin="for the small drop" x={1860} y={440} boyut={36} hiza="sag" />
      <Not t={t} bas={K(2, "although")} metin="The two studies differed in other ways too" x={1860} y={580} boyut={32} hiza="sag" genislik={420} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S33;

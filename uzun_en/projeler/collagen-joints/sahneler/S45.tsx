// Sahne 45 — dize sürülen jel ve haplar: sağda iki satırlı karşılaştırma.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1800])}>
        {/* tüpteki sahte yazı örtülür */}
        <div style={{ position: "absolute", left: 890, top: 494, width: 38, height: 28, background: "#FBFAF6", borderRadius: 6, filter: "blur(1px)" }} />
        <Etiket t={t} bas={K(0, "gels")} capa={[912, 470]} konum={[990, 250]} metin="GEL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "knee")} capa={[790, 715]} konum={[1080, 800]} metin="ON THE KNEE" renk={RENK.yesil} />
      </Kamera>
      <Liste t={t} x={1220} y={180} boyut={42} isaret="onay" genislik={660} ogeler={[
        { bas: K(0, "Anti-inflammatory"), metin: "Anti-inflammatory gels" },
        { bas: K(1, "Pills"), metin: "Pills: also recommended" },
      ]} />
      <Liste t={t} x={1220} y={370} boyut={42} isaret="nokta" genislik={660} ogeler={[
        { bas: K(1, "more"), metin: "Pills carry more risks", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(1, "ask")} satirlar={s.meta.baslik!.satirlar} x={1520} y={590} boyut={100} hiza="orta" />
      <Not t={t} bas={K(1, "which")} metin="Which is safe for you?" x={1520} y={790} hiza="orta" genislik={640} boyut={38} />
    </>
  );
};

export default S45;

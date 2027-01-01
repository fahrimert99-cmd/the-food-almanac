// Sahne 11 — anlamlı etki bulunmayanlar.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 25, 1850])}>
        <Etiket t={t} bas={K(0, "hand grip")} capa={[390, 520]} konum={[240, 210]} metin="HAND GRIP" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "no significant")} satirlar={s.meta.baslik!.satirlar} x={1160} y={190} boyut={120} />
      <Not t={t} bas={K(0, "no significant") + 0.4} metin="NO SIGNIFICANT EFFECT ON" x={1164} y={404} boyut={30} renk={RENK.mercan} agirlik={800} />
      <Liste t={t} x={1160} y={478} aralik={112} boyut={36} isaret="carpi" genislik={720} ogeler={[
        { bas: K(0, "hand grip"), metin: "HAND GRIP", renk: RENK.mercan },
        { bas: K(0, "physical performance"), metin: "PHYSICAL PERFORMANCE", renk: RENK.mercan },
        { bas: K(0, "total lean mass"), metin: "TOTAL LEAN MASS", renk: RENK.mercan },
        { bas: K(0, "body fat"), metin: "BODY FAT", renk: RENK.mercan },
      ]} />
      <div style={{ fontFamily: INTER }}>
        <Not t={t} bas={K(0, "meaning what")} metin="lean = not fat or bone" x={1232} y={750} boyut={24} renk={RENK.gri} />
      </div>
    </>
  );
};

export default S11;

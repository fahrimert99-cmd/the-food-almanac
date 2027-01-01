// Sahne 20 — pürüzsüz kabuk daha kolay temizlenir; kâğıt havluyla silmek yetersiz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "Wiping");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "apples")} capa={[640, 560]} konum={[1230, 500]} metin="SMOOTH SKIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "folds")} capa={[260, 480]} konum={[300, 150]} metin="FOLDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "tiny florets")} capa={[1000, 800]} konum={[1300, 780]} metin="TINY FLORETS" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "came cleaner")} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={210} boyut={92} hiza="sag"
        bitis={t2 - 0.3} />
      <Not t={t} bas={K(0, "germs")} bitis={t2 - 0.3} metin="more places for germs to hold on" x={1850} y={390} hiza="sag" genislik={640} />
      {/* 2. cümle: iki yöntemin karşılaştırması */}
      <Liste t={t} x={1260} y={160} aralik={110} boyut={38} isaret="carpi" genislik={640} ogeler={[
        { bas: K(1, "paper towel"), metin: "Paper towel wipe", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1260} y={270} boyut={38} isaret="onay" genislik={640} ogeler={[
        { bas: K(1, "soaking"), metin: "Soak and rinse did better" },
      ]} />
    </>
  );
};

export default S20;

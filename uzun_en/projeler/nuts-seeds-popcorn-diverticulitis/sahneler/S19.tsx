// Sahne 19 — zayıf nokta: çalışmadaki herkes erkekti; kadınlar ne olacak?
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(2, "After") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [20, 70, 1740])}>
        <Etiket t={t} bas={K(2, "women")} capa={[890, 560]} konum={[900, 140]} renk={RENK.altin} metin="WOMEN" />
      </Kamera>
      <div style={{ opacity: sol(t, cik) }}>
        <BaslikBlok t={t} bas={K(0, "weakness")} satirlar={["ONE", "WEAKNESS"]} x={1480} y={300} boyut={120} hiza="orta" />
        <Not t={t} bas={K(1, "Every person")} metin="EVERY PERSON IN THAT STUDY" x={1480} y={560} hiza="orta" genislik={720} boyut={32} agirlik={800} renk={RENK.altin} />
        <Baslik t={t} bas={K(1, "man")} metin="WAS A MAN" x={1480} y={680} boyut={104} hiza="orta" renk={RENK.mercan} />
      </div>
      <BaslikBlok t={t} bas={cik + 0.25} satirlar={s.meta.baslik?.satirlar ?? ["WHAT ABOUT", "WOMEN?"]} x={1460} y={260} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "age 50")} vurgu="AFTER 50" x={1460} y={500} genislik={480} boyut={100} />
      <Not t={t} bas={K(2, "actually")} metin="Diverticulitis is actually" x={1460} y={700} hiza="orta" genislik={700} boyut={36} />
      <Baslik t={t} bas={K(2, "more common")} metin="MORE COMMON IN WOMEN" x={1460} y={800} boyut={64} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S19;

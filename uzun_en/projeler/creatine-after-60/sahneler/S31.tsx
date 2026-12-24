// Sahne 31 — yürüme testi: kreatin grubu ~1,5 sn hızlandı; kuvvet benzer.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [20, 90, 1760])}>
        <Etiket t={t} bas={K(0, "short course")} bitis={cik} capa={[600, 640]} konum={[260, 520]} metin="SHORT COURSE" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "walked")} bitis={cik} metin="WALKING SPEED" x={1500} y={170} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "80 meters")} bitis={cik} metin="80 meters ≈ 87 yards" x={1500} y={260} hiza="orta" genislik={640} boyut={40} />
      <VurguRozet t={t} bas={K(0, "about a second")} bitis={cik} vurgu="≈ 1.5 SEC" not="faster: creatine group" x={1500} y={380}
        genislik={580} boyut={120} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "placebo group")} bitis={cik} vurgu="BARELY CHANGED" not="placebo group" x={1500} y={640}
        genislik={580} boyut={64} renk={RENK.gri} />
      <Baslik t={t} bas={K(1, "Weight lifted")} metin="STRENGTH TESTS" x={1500} y={300} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Liste t={t} x={1210} y={450} aralik={110} boyut={40} genislik={680} isaret="nokta" ogeler={[
        { bas: K(1, "Weight lifted") + 0.3, metin: "CREATINE: ROSE", renk: RENK.altin },
        { bas: K(1, "Weight lifted") + 0.55, metin: "PLACEBO: ROSE", renk: RENK.gri },
      ]} />
      <Baslik t={t} bas={K(1, "similarly")} metin="SIMILARLY" x={1500} y={750} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S31;

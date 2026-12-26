// Sahne 27 — tek anlık görüntü, kısa denemeler; kanıt karışık.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[2].bas;
  const [sc, al] = pop(t, K(0, "single snapshot"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "short trials")} bitis={bitis} capa={[1220, 570]} konum={[1570, 440]} metin="SHORT TRIALS" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 250, top: 250, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin="ONE SNAPSHOT" renk={RENK.altin} boyut={28} />
      </div>
      <VurguRozet t={t} bas={K(0, "can't prove")} bitis={bitis} vurgu="NOT PROOF" not="that coffee caused it" x={250} y={350}
        renk={RENK.mercan} genislik={360} boyut={72} />
      <VurguRozet t={t} bas={K(1, "no lasting")} bitis={bitis} vurgu="NO LASTING RISE" not="people with hypertension" x={1620} y={720}
        renk={RENK.yesil} genislik={470} boyut={56} />
      <BaslikBlok t={t} bas={K(2, "mixed") - 0.35} satirlar={s.meta.baslik!.satirlar} x={1680} y={240} boyut={100} hiza="orta" />
      <Liste t={t} x={40} y={300} aralik={130} boyut={32} genislik={390} isaret="nokta" ogeler={[
        { bas: K(3, "who took part"), metin: "WHO TOOK PART", renk: RENK.altin },
        { bas: K(3, "how long"), metin: "HOW LONG THEY DRANK", renk: RENK.altin },
        { bas: K(3, "how pressure"), metin: "HOW IT WAS MEASURED", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S27;

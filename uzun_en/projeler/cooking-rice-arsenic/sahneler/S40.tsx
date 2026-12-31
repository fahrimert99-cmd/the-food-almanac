// Sahne 40 — sınırlılıklar: gözlemsel, arsenik ölçülmedi, çoğunlukla Avrupa kökenli; küçük risk dışlanamaz.
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIyi = K(3, "good news");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])} />
      <Baslik t={t} bas={K(0, "observe habits") - 0.3} bitis={tIyi - 0.5} metin="OBSERVATIONAL" renk={RENK.lacivert} x={90} y={160} boyut={92} />
      <Baslik t={t} bas={tIyi} metin="NO CLEAR HARM" x={90} y={160} boyut={92} renk={RENK.koyuYesil} />
      {/* maddeler defterin boş sayfasına yazılır */}
      <Liste t={t} x={400} y={668} aralik={86} boyut={36} isaret="nokta" genislik={760} ogeler={[
        { bas: K(0, "can't prove"), metin: "CAN'T PROVE SAFETY", renk: RENK.altin },
        { bas: K(1, "measure arsenic"), metin: "ARSENIC NOT MEASURED", renk: RENK.mercan },
        { bas: K(1, "European"), metin: "MOSTLY EUROPEAN", renk: RENK.lacivert },
      ]} />
      <VurguRozet t={t} bas={K(2, "small risk")} vurgu="SMALL RISK" not="can't be ruled out, especially bladder cancer" x={1565} y={730}
        boyut={74} genislik={500} renk={RENK.mercan} />
    </>
  );
};

export default S40;

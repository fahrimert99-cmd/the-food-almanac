// Sahne 43 — tek olgu kanıt değildir; MSK uyarıları.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMsk = K(1, "Memorial");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "Still")} capa={[1310, 700]} konum={[1690, 430]} metin="POMEGRANATE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "case")} bitis={tMsk - 0.15} metin="ONE CASE ISN'T PROOF" x={960} y={170} boyut={104} hiza="orta" renk={RENK.lacivert} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tMsk} />}
      <AdimAkisi t={t} x={960} y={150} boyut={34} numarali={false} adimlar={[
        { bas: K(1, "blood thinners"), metin: "ON BLOOD THINNERS?", renk: RENK.mercan },
        { bas: K(1, "check with"), metin: "CHECK WITH CARE TEAM", renk: RENK.yesil },
      ]} />
      <AdimAkisi t={t} x={960} y={232} boyut={34} numarali={false} adimlar={[
        { bas: K(1, "statins"), metin: "STATINS: CAUTION TOO", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S43;

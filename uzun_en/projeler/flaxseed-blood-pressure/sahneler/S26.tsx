// Sahne 26 — bazıları için mümkün olan, kendi sonucun değil; ilaç zamanlaması kuralı geliyor (saat + ilaç kutusu).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [120, 90, 1700])}>
        <Etiket t={t} bas={K(2, "timing rule")} capa={[560, 420]} konum={[330, 330]} metin="TIMING RULE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "medicines")} capa={[1095, 560]} konum={[1430, 420]} metin="MEDICINES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "may be possible")} bitis={b1} metin="POSSIBLE" x={1840} y={220} boyut={116} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "some people")} bitis={b1} metin="FOR SOME PEOPLE" x={1840} y={340} boyut={80} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "does not tell")} bitis={b2} metin="NOT A PREDICTION" x={1840} y={220} boyut={92} hiza="sag" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "your own reading")} bitis={b2} metin="for your own reading" x={1840} y={290} boyut={44} hiza="sag" />
      <Baslik t={t} bas={K(2, "practical part")} metin="COMING UP" x={1840} y={170} boyut={34} hiza="sag" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(2, "practical part") + 0.2} metin="PRACTICAL PART" x={1840} y={255} boyut={88} hiza="sag" renk={RENK.lacivert} />
    </>
  );
};

export default S26;

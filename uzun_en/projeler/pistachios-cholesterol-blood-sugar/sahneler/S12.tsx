// Sahne 12 — Penn State: 28 yetişkin, yüksek LDL.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Not, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLdl = K(1, "LDL");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1740])}>
        <Etiket t={t} bas={K(1, "bad cholesterol")} capa={[1000, 350]} konum={[1000, 120]} metin="BAD CHOLESTEROL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "artery walls")} capa={[1330, 500]} konum={[1640, 700]} metin="ARTERY WALLS" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "28")} bitis={tLdl - 0.3} vurgu="28" not="adults studied" x={210} y={300} genislik={320} />
      <VurguRozet t={t} bas={K(0, "LDL")} bitis={tLdl - 0.3} vurgu="LDL" not="elevated" x={1700} y={300} genislik={320} renk={RENK.mercan} />
      <Not t={t} bas={K(0, "Penn State")} bitis={tLdl - 0.3} metin="Penn State" x={210} y={240} hiza="orta" boyut={38} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S12;

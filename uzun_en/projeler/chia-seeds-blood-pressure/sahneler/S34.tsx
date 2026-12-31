// Sahne 34 — A1C: 24 haftalık deney, üçlü karışım.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "mix also included")} capa={[1270, 660]} konum={[1500, 850]} metin="CHIA" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "thick fiber")} capa={[1090, 440]} konum={[900, 190]} renk={RENK.lacivert} metin="THICK FIBER" />
        <Etiket t={t} bas={K(1, "ginseng")} capa={[700, 490]} konum={[340, 320]} renk={RENK.lacivert} metin="GINSENG" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "chia lowered")} renk={RENK.lacivert} metin="LOWER A1C?" x={60} y={180} boyut={78} />
      <VurguRozet t={t} bas={K(1, "24-week")} vurgu="24 WEEKS" not="one trial" x={1630} y={120} boyut={60} genislik={340} />
      <VurguRozet t={t} bas={K(1, "small drop")} vurgu="SMALL DROP" not="in A1C" x={1630} y={300} boyut={50} genislik={340}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S34;

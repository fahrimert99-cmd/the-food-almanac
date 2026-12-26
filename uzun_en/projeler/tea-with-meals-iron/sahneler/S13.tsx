// Sahne 13 — Morck ve ark.: hamburger öğününde kahve –39%, çay –64%.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = s.cumleler[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "coffee")} capa={[690, 300]} konum={[290, 250]} metin="COFFEE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "hamburger")} capa={[640, 800]} konum={[270, 860]} metin="HAMBURGER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "tea")} capa={[1400, 400]} konum={[1690, 250]} metin="TEA" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "another team")} bitis={bit} satirlar={["ONE YEAR", "LATER"]} x={80} y={260} boyut={100} />
      <Not t={t} bas={K(0, "healthy")} bitis={bit} metin="adults with healthy iron levels" x={80} y={440} genislik={380} boyut={34} />
      <VurguRozet t={t} bas={K(1, "39")} vurgu="–39%" not="iron absorbed" x={270} y={310} genislik={320} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "64")} vurgu="–64%" not="iron absorbed" x={1728} y={310} genislik={290} renk={RENK.mercan} />
    </>
  );
};

export default S13;

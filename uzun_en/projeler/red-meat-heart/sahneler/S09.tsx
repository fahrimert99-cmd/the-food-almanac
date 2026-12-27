import React from "react";
import { Etiket, KaynakEtiketi, Kamera, SP, VurguRozet, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

// 2010 Harvard derlemesi: kitaplar = çalışmalar, biftek = işlenmemiş et
const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "twenty studies")} capa={[560, 330]} konum={[225, 250]} metin="20 STUDIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "unprocessed red meat")} capa={[1150, 850]} konum={[1590, 900]} metin="UNPROCESSED RED MEAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Harvard review")} />}
      <VurguRozet t={t} bas={K(1, "more than a million")} vurgu="1M+" not="people" x={225} y={430} genislik={320} />
      <VurguRozet t={t} bas={K(2, "three and a half ounces")} vurgu="3.5 OZ" not="about, per day" x={1300} y={370} genislik={320} boyut={92} />
      <VurguRozet t={t} bas={K(2, "no higher risk")} vurgu="NO HIGHER" not="risk of heart disease" x={1300} y={590} genislik={360} boyut={68} renk={RENK.koyuYesil} />
    </>
  );
};
export default S09;

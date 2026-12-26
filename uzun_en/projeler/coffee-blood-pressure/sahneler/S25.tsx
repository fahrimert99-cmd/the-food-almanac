// Sahne 25 — yüksek tansiyonlularda 24 saatlik ölçüm: +5 / +3; normalde net değişim yok.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const normal = K(1, "People with normal");
  const cik = normal - 0.25;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "24 hour")} bitis={cik} capa={[920, 610]} konum={[990, 390]} metin="24-HOUR MONITOR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "with high")} bitis={cik} metin="WITH HIGH BP" x={1550} y={180} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "24 hour")} bitis={cik} metin="24-hour average, mm Hg" x={1550} y={260} hiza="orta" genislik={600} />
      <VurguRozet t={t} bas={K(0, "five points")} bitis={cik} vurgu="+5" not="top number" x={1550} y={340} genislik={400} boyut={130} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "three on")} bitis={cik} vurgu="+3" not="bottom number" x={1550} y={585} genislik={400} boyut={130} renk={RENK.mercan} />
      <Not t={t} bas={K(0, "compared with")} bitis={cik} metin="vs. abstainers" x={1550} y={850} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={normal} metin="NORMAL PRESSURE" x={1500} y={330} boyut={90} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "no clear change")} vurgu="NO CLEAR CHANGE" x={1500} y={430} genislik={640} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S25;

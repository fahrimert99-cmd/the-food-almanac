// Sahne 23 — Cochrane derlemesi: sağ boş alanda sayılar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "lower sodium")} capa={[1020, 760]} konum={[1090, 520]} metin="LOWER-SODIUM SALT" renk={RENK.yesil} boyut={24} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "26")} metin={b.satirlar[0]} x={1620} y={180} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "randomized")} metin="randomized · Cochrane review" x={1620} y={250} hiza="orta" boyut={32} genislik={560} />
      <VurguRozet t={t} bas={K(1, "5")} vurgu={b.vurgu!} not={b.not} x={1630} y={350} genislik={440} boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "2 and")} vurgu="≈ –2.5" not="bottom number" x={1630} y={620} genislik={440} boyut={104} />
      <Not t={t} bas={K(1, "probably")} metin="PROBABLY LOWERED" x={1630} y={900} hiza="orta" boyut={28} renk={RENK.gri} agirlik={800} genislik={440} />
    </>
  );
};

export default S23;

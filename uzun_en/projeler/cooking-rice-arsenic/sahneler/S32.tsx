// Sahne 32 — pirinç türleri: Consumer Reports ortalamaları.
import React from "react";
import { Baslik, CubukGrafik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b55 = K(1, "55"), b101 = K(2, "101");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "type")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={90} y={230} boyut={104} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "lowest")} metin="Basmati and sushi rice lowest" x={94} y={310} />
      <CubukGrafik t={t} bas={b55} x={1150} y={360} w={720} h={450} maks={115} birimEtiketi="average, parts per billion"
        cubuklar={[
          { etiket: "BASMATI · SUSHI", deger: 55, metin: "≈55", renk: RENK.yesil, bas: b55 },
          { etiket: "LONG · SHORT", deger: 101, metin: "≈101", renk: RENK.altin, bas: b101 },
        ]} />
      <Not t={t} bas={K(1, "published")} bitis={K(3, "All") - 0.2} metin="Testing published in 2026" x={560} y={820} hiza="orta" genislik={720} />
      <VurguRozet t={t} bas={K(3, "52")} vurgu="ALL 52" not="rice products had some inorganic arsenic" x={560} y={770} genislik={720}
        boyut={88} renk={RENK.mercan} />
    </>
  );
};

export default S32;

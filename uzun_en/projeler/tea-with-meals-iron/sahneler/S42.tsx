// Sahne 42 — ekmek öğünü çalışması: C vitamini, en az 50 mg tahmini.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(0, "bread-meal")} capa={[880, 790]} konum={[1190, 880]} renk={RENK.koyuYesil} metin="BREAD MEAL" />
        <Etiket t={t} bas={K(0, "vitamin C")} capa={[330, 540]} konum={[260, 250]} renk={RENK.koyuYesil} metin="VITAMIN C" />
        <Etiket t={t} bas={K(1, "tannic acid")} capa={[700, 420]} konum={[1070, 620]} renk={RENK.koyuYesil} metin="ADDED TANNIC ACID" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "vitamin C")} metin={b.satirlar[0]} x={1500} y={190} boyut={124} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "countered")} metin={b.not!} x={1500} y={275} hiza="orta" boyut={36} genislik={700} agirlik={800} />
      <Not t={t} bas={K(1, "estimated")} metin="Researchers' estimate:" x={1600} y={465} hiza="orta" boyut={34} genislik={600} />
      <VurguRozet t={t} bas={K(1, "50")} vurgu="≥ 50 MG" not="vitamin C, with a lot of added tannic acid" x={1600} y={530}
        genislik={540} boyut={130} renk={RENK.koyuYesil} />
    </>
  );
};

export default S42;

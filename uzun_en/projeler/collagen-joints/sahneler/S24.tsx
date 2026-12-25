// Sahne 24 — Güney Kore çalışması: 80 yetişkin, 3 g, çift kör.
import React from "react";
import { Baslik, Etiket, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const kor = K(2, "Neither");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "collagen peptides")} capa={[430, 500]} konum={[190, 250]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "placebo")} capa={[780, 420]} konum={[800, 185]} metin="OR PLACEBO" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "80")} metin={b.satirlar[0]} x={1440} y={210} boyut={150} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "knee osteoarthritis")} metin="Mild to moderate knee osteoarthritis" x={1440} y={305} hiza="orta" genislik={820} />
      <VurguRozet t={t} bas={K(1, "3")} vurgu={b.vurgu!} not={b.not} x={1440} y={400} genislik={520} boyut={140} />
      <Not t={t} bas={K(1, "six months")} metin="Every day for six months" x={1440} y={665} hiza="orta" genislik={700} agirlik={800} boyut={40} />
      <Ikon t={t} bas={kor} ad="soru" x={1440} y={780} boyut={90} zemin={RENK.lacivert} />
      <Not t={t} bas={K(2, "knew")} metin="Neither side knew who had which" x={1440} y={845} hiza="orta" genislik={820} />
    </>
  );
};

export default S24;

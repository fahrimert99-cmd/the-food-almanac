// Sahne 16 — birleştirilmiş analiz: kitaplar solda, sağda sonuç.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tP = K(0, "pooled"), tN = K(0, "195,102"), tNo = K(0, "no overall"), tHip = K(0, "hip fracture"),
    tMen = K(1, "men"), tThin = K(1, "too thin"), tQ = K(1, "settle");
  const ara = tMen - 0.3;
  const x = 1480;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={tP} capa={[620, 560]} konum={[330, 230]} metin="EARLIER STUDIES" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={tP} metin={b.satirlar[0]} x={x} y={210} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tN} bitis={ara} metin="195,102 women" x={x} y={300} hiza="orta" genislik={640} boyut={46} agirlik={800} />
      <Baslik t={t} bas={tNo} bitis={ara} metin="NO OVERALL" x={x} y={490} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tNo + 0.2} bitis={ara} metin="LINK" x={x} y={625} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={tHip} bitis={ara} metin="milk and hip fracture" x={x} y={720} hiza="orta" genislik={640} boyut={40} />
      <Baslik t={t} bas={tMen} metin="IN MEN" x={x} y={400} boyut={100} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={tThin} metin="DATA TOO THIN" x={x} y={530} boyut={94} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={tQ} ad="soru" x={x} y={700} boyut={150} zemin={RENK.altin} />
    </>
  );
};

export default S16;

// Sahne 24 — 3 dk sirke + durulama marulda sudan iyiydi; salatalık ve domateste net fark yok.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = s.meta.baslik?.satirlar ?? [];
  const t2 = K(1, "On cucumbers");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1810])}>
        <Etiket t={t} bas={K(0, "lettuce")} capa={[300, 360]} konum={[250, 140]} metin="LETTUCE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "cucumbers")} capa={[930, 370]} konum={[980, 180]} metin="CUCUMBERS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "tomatoes")} capa={[1040, 750]} konum={[1420, 900]} metin="TOMATOES" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "Three minutes")} vurgu="3 MIN" not="in vinegar solution, then rinse" x={1570} y={150}
        genislik={500} bitis={t2 - 0.3} />
      <Baslik t={t} bas={K(0, "beat water")} metin={satir[0] ?? ""} x={1850} y={500} boyut={100} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(0, "water alone")} metin="vinegar beat water alone" x={1850} y={565} hiza="sag" genislik={600} />
      <Baslik t={t} bas={t2 + 0.2} metin={satir[1] ?? ""} x={1860} y={690} boyut={76} renk={RENK.lacivert} hiza="sag" />
      <Not t={t} bas={K(1, "no clear difference")} metin="no clear difference from water" x={1850} y={750} hiza="sag" genislik={600} />
    </>
  );
};

export default S24;

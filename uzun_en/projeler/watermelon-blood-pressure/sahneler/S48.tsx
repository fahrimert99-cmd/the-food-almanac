// Sahne 48 — ikinci fikir: DASH düzeni; masadaki her grup adı söylendikçe etiketlenir.
import React from "react";
import { ANTON, Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1600;

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Two"), 0.4);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(2, "vegetables")} capa={[270, 340]} konum={[270, 180]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "fruits")} capa={[890, 590]} konum={[1090, 390]} metin="FRUITS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "whole grains")} capa={[420, 860]} konum={[210, 925]} metin="WHOLE GRAINS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "beans")} capa={[795, 760]} konum={[780, 925]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "low-fat dairy")} capa={[650, 430]} konum={[650, 190]} metin="LOW-FAT DAIRY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "Watermelon")} capa={[1030, 800]} konum={[1180, 925]} metin="WATERMELON" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: X - 48, top: 120, width: 96, height: 96, borderRadius: "50%", background: RENK.altin,
        color: "#fff", fontFamily: ANTON, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${sc})`, opacity: al }}>2</div>
      <Not t={t} bas={K(1, "stronger")} metin="stronger support" genislik={460} x={X} y={232} boyut={36} hiza="orta" />
      <Baslik t={t} bas={K(2, "The DASH")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={X} y={360} boyut={116} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "pattern")} metin={s.meta.baslik?.satirlar[1] ?? ""} x={X} y={485} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "recommended")} ad="onay" x={X} y={630} boyut={100} />
      <Not t={t} bas={K(2, "recommended")} metin="recommended for blood pressure" genislik={520} x={X} y={695} boyut={34} agirlik={800} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(2, "recommended")} metin={s.meta.etiket} />}
    </>
  );
};

export default S48;

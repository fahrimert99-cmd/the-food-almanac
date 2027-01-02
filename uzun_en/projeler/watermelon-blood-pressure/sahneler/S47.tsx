// Sahne 47 — birinci fikir: tuzlu/şekerli atıştırmalık yerine bir kâse karpuz.
import React from "react";
import { ANTON, Baslik, Etiket, Img, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, staticFile } from "../kutuphane";

const X = 1420;

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "One"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        {/* sol alttaki sahte imza: hemen altındaki temiz tarama dokusu üstüne kopyalanır */}
        <div style={{ position: "absolute", left: 85, top: 720, width: 200, height: 90, overflow: "hidden",
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 68%, transparent 100%)" }}>
          <Img src={staticFile("img/tam/47.jpg")} style={{ position: "absolute", left: -85, top: -795, width: 1920, height: 1080 }} />
        </div>
        <Etiket t={t} bas={K(1, "watermelon")} capa={[520, 460]} konum={[520, 185]} metin="FRESH WATERMELON" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "salty")} capa={[1150, 680]} konum={[1010, 270]} metin="SALTY OR SUGARY" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: X - 48, top: 130, width: 96, height: 96, borderRadius: "50%", background: RENK.altin,
        color: "#fff", fontFamily: ANTON, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${sc})`, opacity: al }}>1</div>
      <Baslik t={t} bas={K(1, "Have")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={X} y={300} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "in place of")} metin={s.meta.baslik?.satirlar[1] ?? ""} x={X} y={430} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "cup or so")} metin="a cup or so" genislik={400} x={X} y={515} boyut={34} hiza="orta" />
      <Baslik t={t} bas={K(2, "good food")} metin="A GOOD FOOD," x={X + 120} y={730} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "not as")} metin="NOT A MEDICINE" x={X + 120} y={830} boyut={80} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S47;

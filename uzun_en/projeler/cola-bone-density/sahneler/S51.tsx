// Sahne 51 — İKİ: kemiğe yük bindiren hareket (yürüyüş, ağırlık, bant).
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "dancing"), 0.5);
  const [sn, an] = pop(t, 0.05, 0.5);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(2, "Walking")} capa={[290, 500]} konum={[300, 180]} metin="WALKING" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "weights")} capa={[1030, 480]} konum={[1040, 220]} metin="WEIGHTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "bands")} capa={[1000, 770]} konum={[1290, 880]} metin="BANDS" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1570, top: 120, transform: `translateX(-50%) scale(${sn})`, opacity: an }}>
        <Hap metin="STEP TWO" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(1, "Move")} metin="WALK AND" x={1570} y={260} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "load")} metin="LIFT" x={1570} y={385} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1570, top: 460, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="OR DANCING" renk={RENK.yesil} />
      </div>
      <VurguRozet t={t} bas={K(2, "30")} vurgu="30 MIN" not="three times a week" x={1570} y={555} genislik={440} />
      <Not t={t} bas={K(3, "Start gently")} metin="Start gently, build up steadily" x={1570} y={780} boyut={34} hiza="orta" genislik={420} agirlik={800} />
    </>
  );
};

export default S51;

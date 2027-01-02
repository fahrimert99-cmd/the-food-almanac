// Sahne 49 — alışkanlık 3: duman uyarıdır; yüksek ısı için çelik/döküm
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(2, "And save");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1890], [20, 20, 1800])}>
        <Etiket t={t} bas={K(1, "smoking oil")} bitis={iki} capa={[530, 270]} konum={[980, 520]} metin="SMOKING OIL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "steel or")} capa={[230, 640]} konum={[360, 120]} metin="STEEL OR CAST IRON" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "high-heat")} capa={[600, 530]} konum={[1060, 800]} metin="HIGH-HEAT SEARING" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Three")} metin="HABIT 3" x={1625} y={250} boyut={40} renk={RENK.altin} font="inter" aralik={6} hiza="orta" />
      <Ikon t={t} bas={K(1, "warning")} bitis={iki} ad="uyari" x={1625} y={380} boyut={130} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "take the pan")} bitis={iki} metin="OFF THE HEAT" x={1625} y={540} boyut={84} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={iki} metin="HIGH HEAT?" x={1625} y={390} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "steel or")} metin="USE IRON" x={1625} y={520} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "broiling")} metin="broiling · grilling · searing" x={1625} y={610} boyut={32} hiza="orta" genislik={600} />
    </AbsoluteFill>
  );
};
export default S49;

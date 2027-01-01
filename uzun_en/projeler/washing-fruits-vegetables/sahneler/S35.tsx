// Sahne 35 — neden bu iki ilaç: biri dokuya geçer, diğeri yüzeye yakın kalır.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBir = K(2, "One tends");
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 50, 1760])}>
        <Etiket t={t} bas={K(1, "Thiabendazole")} metin="THIABENDAZOLE" capa={[530, 500]} konum={[290, 250]} renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apple peel")} bitis={tBir - 0.2} metin="GETS THROUGH PEEL" capa={[730, 480]} konum={[800, 890]} renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "move into plant tissue")} metin="MOVES INTO TISSUE" capa={[830, 640]} konum={[800, 890]} renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "the other")} metin="THE OTHER ONE" capa={[1440, 520]} konum={[1650, 260]} renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "near the surface")} metin="NEAR THE SURFACE" capa={[1218, 570]} konum={[1440, 890]} renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(2, "move into")} kaynak={[650, 520]} hedef={[880, 580]} kavis={-90} yayilma={30} hedefYayilma={90}
          adet={26} aralik={0.14} renk={RENK.mercan} tohum="s35" />
      </Kamera>
      <Baslik t={t} bas={K(0, "these two")} metin="WHY THESE TWO?" x={960} y={140} boyut={96} hiza="orta" renk={RENK.lacivert} />
    </AbsoluteFill>
  );
};

export default S35;

// Sahne 51 — uzun vadede depo yeterliyse sorun yok; düşükse zamanlama + C vitamini.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const dusuk = K(1, "If yours");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        {/* Görseldeki dikey renk dikişini kum saatinin üstünde yumuşat */}
        <div style={{ position: "absolute", left: 760, top: 0, width: 200, height: 136,
          background: "linear-gradient(to right, rgba(247,245,232,0), rgba(247,245,232,1))" }} />
        <Etiket t={t} bas={K(0, "long term")} bitis={dusuk - 0.2} capa={[1010, 420]} konum={[1350, 360]} metin="LONG TERM" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "healthy iron stores")} bitis={dusuk - 0.2} satirlar={["HEALTHY", "IRON STORES"]} x={70} y={220} boyut={80} />
      <Not t={t} bas={K(0, "seem fine")} bitis={dusuk - 0.2} metin="generally seem fine" x={74} y={370} boyut={38} agirlik={800} renk={RENK.koyuYesil} />

      <Not t={t} bas={dusuk} metin="IF YOURS RUN LOW" x={1150} y={120} boyut={36} agirlik={800} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "drink tea")} satirlar={["TIMING"]} x={1146} y={220} boyut={92} />
      <BaslikBlok t={t} bas={K(1, "add")} satirlar={["PLUS VITAMIN C"]} x={1146} y={324} boyut={92} renkler={[RENK.koyuYesil]} />
      <Liste t={t} x={1150} y={420} aralik={78} boyut={34} isaret="onay" genislik={720} ogeler={[
        { bas: K(1, "drink tea"), metin: "Tea between meals" },
        { bas: K(1, "coffee"), metin: "Coffee an hour before eating" },
        { bas: K(1, "add vitamin"), metin: "Add vitamin C" },
      ]} />
    </>
  );
};

export default S51;

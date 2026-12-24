// Sahne 3 — meyve kâsesi: hangi meyve, ne kadar. Sahte yazılı ölçü kabı metin kartıyla örtülür.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        {/* sahte yazılı ölçü kabını baştan sona örten kart */}
        <div style={{ position: "absolute", left: 1180, top: 430, width: 610, height: 510, boxSizing: "border-box",
          background: RENK.kagitAcik, border: `5px solid ${RENK.altin}`, borderRadius: 34, boxShadow: "0 14px 34px rgba(48,40,34,0.22)" }} />
        <Etiket t={t} bas={K(0, "gentlest")} capa={[640, 470]} konum={[260, 400]} metin="APPLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "gentlest") + 0.15} capa={[1090, 340]} konum={[1400, 240]} metin="PEARS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "gentlest") + 0.3} capa={[1010, 560]} konum={[280, 720]} metin="GRAPES" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "which fruits")} metin="WHICH FRUITS?" x={620} y={120} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={0.1} bitis={K(0, "how much") - 0.2} metin="BY THE END" x={1500} y={665} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "how much")} metin="HOW MUCH?" x={1500} y={620} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "your bowl")} metin="IN YOUR BOWL" x={1500} y={740} boyut={58} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S03;

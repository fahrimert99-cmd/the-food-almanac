// Sahne 58 — Framingham özeti: kalçada düşük yoğunluk; erkekler ve omurgada bağlantı yok.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yok = [
    { ifade: "Men", metin: "MEN: NO LINK", y: 650 },
    { ifade: "spine", metin: "SPINE: NO LINK", y: 760 },
  ];
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "drank cola")} capa={[430, 340]} konum={[760, 380]} metin="DAILY COLA" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "regular")} capa={[470, 460]} konum={[760, 470]} metin="REGULAR OR DIET" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "lower bone density")} capa={[1430, 570]} konum={[1500, 380]} metin="LOWER BONE DENSITY" renk={RENK.mercan} />
        {yok.map((o) => {
          const [sc, al] = pop(t, K(1, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ position: "absolute", left: 730, top: o.y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={RENK.gri} boyut={32} />
            </div>
          );
        })}
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Framingham")} metin="Framingham study" />
      <BaslikBlok t={t} bas={K(0, "women")} satirlar={["WOMEN'S HIPS"]} x={1300} y={210} hiza="orta" boyut={104} />
    </>
  );
};

export default S58;

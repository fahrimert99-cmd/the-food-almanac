// Sahne 53 — 2012 çalışması: ilişki var, ama deneme değil.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "people with gout"), 0.5);
  const tDeneme = K(1, "not a trial");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "cherries")} capa={[760, 450]} konum={[280, 390]} metin="CHERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fresh fruit")} capa={[1375, 885]} konum={[1620, 700]} metin="MOSTLY FRESH" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "study")} metin="Arthritis & Rheumatism · 2012" />
      <div style={{ position: "absolute", left: 60, top: 140, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="PEOPLE WITH GOUT" renk={RENK.altin} />
      </div>
      <BaslikBlok t={t} bas={K(0, "fewer attacks")} satirlar={["FEWER", "ATTACKS"]} x={1660} y={190} boyut={104} hiza="orta" />
      <Ikon t={t} bas={tDeneme} ad="carpi" x={1480} y={470} boyut={78} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1535, top: 441, opacity: pop(t, tDeneme, 0.5)[1] }}>
        <Hap metin="NOT A TRIAL" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S53;

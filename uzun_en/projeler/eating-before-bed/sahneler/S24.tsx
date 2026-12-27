// Sahne 24 — sınırlar: genini bilmiyoruz; yemek değil içecek; diyabetsiz kişiler.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIcecek = K(1, "sugar drink"), tYemek = K(1, "real dinner"), tDiy = K(1, "without diabetes");
  const [sc, al] = pop(t, tDiy, 0.5);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={tIcecek} capa={[430, 300]} konum={[790, 250]} metin="SUGAR DRINK" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tYemek} capa={[900, 800]} konum={[1250, 870]} metin="NOT A REAL DINNER" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Ikon t={t} bas={K(0, "know")} bitis={c[1].bas - 0.15} ad="soru" x={1430} y={350} boyut={150} zemin={RENK.altin} />
      <Not t={t} bas={K(0, "which version")} bitis={c[1].bas - 0.15} metin="Which version do you carry?" x={1430} y={470} hiza="orta" genislik={640} boyut={44} agirlik={800} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <BaslikBlok t={t} bas={tIcecek} satirlar={["A DRINK,", "NOT A MEAL"]} x={1440} y={330} boyut={128} hiza="orta" />
      </div>
      <div style={{ position: "absolute", left: 1440, top: 610, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="PEOPLE WITHOUT DIABETES" renk={RENK.koyuYesil} boyut={32} />
      </div>
    </>
  );
};

export default S24;

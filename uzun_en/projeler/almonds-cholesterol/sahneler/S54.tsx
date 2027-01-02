// Sahne 54 — kalsiyum oksalat taşı: NIDDK uyarısı; miktarı doktora sor.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[1].bas - 0.3;
  const [sc, al] = pop(t, K(0, "calcium oxalate"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "avoid nuts")} metin="NUTS" renk={RENK.mercan} capa={[1150, 850]} konum={[1580, 820]} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 280, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="CALCIUM OXALATE" renk={RENK.altin} boyut={28} />
      </div>
      <BaslikBlok t={t} bas={K(0, "kidney stones")} satirlar={["KIDNEY", "STONES"]} x={60} y={430} boyut={124} />
      <BaslikBlok t={t} bas={K(0, "may want")} bitis={bitis} satirlar={["MAY WANT", "TO AVOID", "NUTS"]} x={1860} y={290} boyut={80} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "Ask")} satirlar={["ASK YOUR", "DOCTOR OR", "DIETITIAN"]} x={1860} y={290} boyut={72} hiza="sag" />
      <Not t={t} bas={K(1, "what amount")} metin="What amount is right for you?" x={1860} y={550} hiza="sag" boyut={36} agirlik={800}
        renk={RENK.koyuYesil} genislik={340} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National Institutes")} />}
    </>
  );
};

export default S54;

// Sahne 21 — başlangıç değerleri: kalsiyum, protein, D vitamini (sağ boş alan).
import React from "react";
import { Baslik, Hap, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sg, ag] = pop(t, K(0, "smaller group"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])} />
      <Baslik t={t} bas={K(0, "At the start")} metin={b.satirlar[0]} x={1400} y={190} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1400, top: 300, transform: `translate(-50%, -50%) scale(${sg})`, opacity: ag }}>
        <Hap metin="SMALLER CHECKED GROUP" renk={RENK.lacivert} boyut={30} />
      </div>
      <VurguRozet t={t} bas={K(0, "689")} vurgu={b.vurgu!} not="calcium a day" x={1260} y={370} genislik={400} />
      <VurguRozet t={t} bas={K(0, "57 grams")} vurgu="57 g" not="protein a day" x={1670} y={370} genislik={380} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "a day")} metin="Calcium: below the trial's target" x={1400} y={600} hiza="orta" genislik={800} boyut={32} />
      <Ikon t={t} bas={K(1, "adequate")} ad="onay" x={1150} y={760} boyut={92} />
      <Not t={t} bas={K(1, "Vitamin D")} metin="Vitamin D: adequate" x={1220} y={716} boyut={42} agirlik={800} />
      <Not t={t} bas={K(1, "routine supplements")} metin="thanks to routine supplements" x={1220} y={772} boyut={32} />
    </>
  );
};

export default S21;

// Sahne 49 — adım beş: eczacıya sor. Görsel solda, sağ yarı boş kâğıt.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "They") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])} />
      <BaslikBlok t={t} bas={K(1, "Ask your pharmacist")} satirlar={s.meta.baslik!.satirlar} x={1440} y={220} boyut={104} hiza="orta" />
      <Liste t={t} x={1110} y={500} boyut={40} aralik={100} isaret="nokta" ogeler={[
        { bas: K(1, "medicine"), metin: "EVERY MEDICINE", renk: RENK.koyuYesil, bitis: gec },
        { bas: K(1, "supplement"), metin: "EVERY SUPPLEMENT", renk: RENK.koyuYesil, bitis: gec },
        { bas: K(1, "heartburn"), metin: "HEARTBURN REMEDIES", renk: RENK.altin, bitis: gec },
      ]} />
      <Liste t={t} x={1110} y={530} boyut={42} aralik={120} isaret="onay" ogeler={[
        { bas: K(2, "spot conflicts"), metin: "SPOT CONFLICTS" },
        { bas: K(2, "plan"), metin: "PLAN THE DAY" },
      ]} />
    </>
  );
};

export default S49;

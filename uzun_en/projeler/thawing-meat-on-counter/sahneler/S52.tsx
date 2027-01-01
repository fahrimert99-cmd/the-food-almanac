// Sahne 52 — ne zaman doktor aranır: belirtiler listesi, ardından susuzluk işaretleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit = c[1].bas - 0.15;
  const oge = (metin: string, ifade: string) => ({ bas: K(0, ifade), metin, renk: RENK.mercan, bitis: bit });
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1830])}>
        <Etiket t={t} bas={K(0, "call a doctor")} capa={[760, 470]} konum={[780, 230]} metin="CALL A DOCTOR" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.4} satirlar={s.meta.baslik!.satirlar} x={1200} y={170} boyut={104} />
      <Liste t={t} x={1200} y={380} aralik={100} boyut={34} isaret="nokta" genislik={680} ogeler={[
        oge("Bloody diarrhea", "bloody diarrhea"),
        oge("Fever over 102°F", "fever over 102"),
        oge("Diarrhea over 3 days", "diarrhea lasting"),
        oge("Can't keep liquids down", "vomiting"),
        oge("Signs of dehydration", "signs of dehydration"),
      ]} />
      <Not t={t} bas={c[1].bas} metin="SIGNS OF DEHYDRATION" x={1200} y={400} boyut={36} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1200} y={490} aralik={110} boyut={38} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "very little urine"), metin: "Very little urine", renk: RENK.altin },
        { bas: K(1, "dry mouth"), metin: "Dry mouth", renk: RENK.altin },
        { bas: K(1, "feeling dizzy"), metin: "Dizzy when standing up", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S52;

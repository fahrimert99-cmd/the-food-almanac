// Sahne 56 — potasyum genelde normale döner; acil belirtilerde 911.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAcil = c[1].bas;
  const b = s.meta.baslik?.satirlar ?? ["CALL 911"];
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "eating it")} bitis={tAcil - 0.2} capa={[450, 850]} konum={[900, 900]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin="U.S. FDA" bas={K(0, "FDA")} bitis={tAcil - 0.2} />
      <BaslikBlok t={t} bas={K(0, "potassium")} bitis={tAcil - 0.2} satirlar={["POTASSIUM", "USUALLY RETURNS", "TO NORMAL"]} x={1250} y={300} boyut={90} />
      <Not t={t} bas={K(0, "once people stop")} bitis={tAcil - 0.2} metin="once people stop eating it" x={1250} y={590} boyut={36} />
      <Ikon t={t} bas={tAcil} ad="uyari" x={1298} y={190} zemin={RENK.mercan} />
      <Baslik t={t} bas={tAcil + 0.1} metin="EMERGENCIES" x={1366} y={190} boyut={64} renk={RENK.mercan} />
      <Liste t={t} x={1250} y={285} boyut={36} aralik={84} genislik={700} isaret="nokta" ogeler={[
        { bas: K(1, "chest pain"), metin: "CHEST PAIN", renk: RENK.mercan },
        { bas: K(1, "fainting"), metin: "FAINTING", renk: RENK.mercan },
        { bas: K(1, "trouble breathing"), metin: "TROUBLE BREATHING", renk: RENK.mercan },
      ]} />
      {b.map((m, i) => (
        <Baslik key={i} t={t} bas={K(1, "call")} metin={m} x={1250} y={640 + i * 160} boyut={150} renk={RENK.mercan} />
      ))}
      <Not t={t} bas={K(1, "right away")} metin="Right away" x={1256} y={750} boyut={40} agirlik={800} />
    </>
  );
};

export default S56;

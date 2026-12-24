// Sahne 27 — Saskatchewan kemik denemesi: 237 kadın, 2 yıl.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [20, 80, 1760])}>
        <Etiket t={t} bas={K(1, "walking")} capa={[560, 850]} konum={[760, 640]} metin="WALKING" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Researchers")} satirlar={["THE BONE", "TRIAL"]} x={1520} y={170} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "237")} vurgu="237" not="women, followed for two years" x={1520} y={360} genislik={520} boyut={130} />
      <Not t={t} bas={K(0, "average age")} metin="Saskatchewan · average age 59" x={1520} y={600} hiza="orta" genislik={640} boyut={34} />
      <Liste t={t} x={1210} y={700} aralik={100} boyut={34} genislik={680} isaret="onay" ogeler={[
        { bas: K(1, "strength training"), metin: "STRENGTH · 3 DAYS A WEEK" },
        { bas: K(1, "walking"), metin: "WALKING · 6 DAYS A WEEK" },
      ]} />
    </>
  );
};

export default S27;

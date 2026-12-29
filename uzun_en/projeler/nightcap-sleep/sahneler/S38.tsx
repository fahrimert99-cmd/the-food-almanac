// Sahne 38 — uyku ilaçları.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[2].bas - 0.1, tMix = K(2, "alcohol");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        <Etiket t={t} bas={tMix} capa={[760, 790]} konum={[960, 650]} renk={RENK.altin} metin="ALCOHOL" />
      </Kamera>
      {/* kaynak hapı görseldeki üçgeni kapatmasın diye sağ alta kaydırılır */}
      <div style={{ position: "absolute", left: 1084, top: 0, width: 830, height: 1080 }}>
        <KaynakEtiketi t={t} metin={s.meta.etiket!} y={870} />
      </div>
      <Baslik t={t} bas={K(0, "sleep medicines")} metin={s.meta.baslik!.satirlar[0]} renk={RENK.mercan} x={1140} y={230} boyut={130} />
      <Liste t={t} x={1140} y={360} genislik={740} boyut={44} aralik={120} isaret="nokta" ogeler={[
        { bas: K(1, "zolpidem"), metin: "Zolpidem (Ambien)", bitis: gec },
        { bas: K(1, "eszopiclone"), metin: "Eszopiclone (Lunesta)", bitis: gec },
        { bas: K(1, "temazepam"), metin: "Temazepam", bitis: gec },
      ]} />
      <Liste t={t} x={1140} y={360} genislik={740} boyut={44} aralik={120} isaret="carpi" ogeler={[
        { bas: K(2, "slow breathing"), metin: "Slower breathing", renk: RENK.mercan },
        { bas: K(2, "impair movement"), metin: "Impaired movement", renk: RENK.mercan },
        { bas: K(2, "cloud memory"), metin: "Clouded memory", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(2, "cloud memory") + 0.3} metin={s.meta.baslik!.not!} x={1180} y={740} boyut={34} agirlik={800} genislik={720} renk={RENK.koyuYesil} />
    </>
  );
};

export default S38;

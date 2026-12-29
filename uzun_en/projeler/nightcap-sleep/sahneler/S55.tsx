import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol, type SP } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "Your pharmacist") - 0.5;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* fincan üstünde etiket: sakin akşam rutini */}
        <Etiket t={t} bas={K(0, "calming routine")} bitis={gecis} capa={[560, 640]} konum={[470, 250]} renk={RENK.yesil} metin="CALMING ROUTINE" />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={1100} />

      {/* ilk cümle: üç seçenek */}
      <div style={{ opacity: sol(t, gecis) }}>
        <BaslikBlok t={t} bas={K(0, "Better choices")} satirlar={["BETTER CHOICES"]} x={1100} y={250} boyut={92} renkler={[RENK.koyuYesil]} />
      </div>
      <Liste t={t} x={1100} y={380} aralik={120} boyut={40} genislik={780} isaret="onay" ogeler={[
        { bas: K(0, "calming routine"), metin: "Calming routine", bitis: gecis },
        { bas: K(0, "safe path"), metin: "Safe path at night", bitis: gecis },
        { bas: K(0, "therapy"), metin: "Therapy for insomnia", bitis: gecis },
      ]} />

      {/* ikinci cümle: eczacı */}
      <BaslikBlok t={t} bas={K(1, "Your pharmacist")} satirlar={["ASK YOUR", "PHARMACIST"]} x={1100} y={300} boyut={104} />
      <Liste t={t} x={1100} y={500} boyut={40} genislik={780} isaret="onay" ogeler={[
        { bas: K(1, "check your medicines"), metin: "Check your medicines" },
      ]} />
      <VurguRozet t={t} bas={K(1, "few minutes")} vurgu="A FEW MINUTES" x={1400} y={640} boyut={68} genislik={520} />
    </>
  );
};

export default S55;

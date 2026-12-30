// Sahne 35 — İspanya çalışması: 54 yetişkin, günde yaklaşık 2 ons, 4 ay.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOz = K(1, "about 2 ounces");
  const tKontrol = K(1, "compared with a control diet");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 30, 1780])}>
        <Etiket t={t} bas={tOz} capa={[945, 430]} konum={[960, 200]} metin="≈ 2 OZ A DAY" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "Spain") - 0.1} bitis={K(1, "54") - 0.1} metin="FROM SPAIN" x={960} y={220} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "54")} vurgu="54" not="adults with prediabetes" x={235} y={150} genislik={360} />
      <VurguRozet t={t} bas={K(1, "four months")} vurgu="4" not="months" x={590} y={150} genislik={250} renk={RENK.koyuYesil} />
      <div style={{ opacity: eout(ilerle(t, K(1, "lowered"), 0.4)) * sol(t, 1e9) }}>
        <Not t={t} bas={K(1, "lowered")} metin="LOWERED" x={1300} y={130} boyut={30} renk={RENK.altin} agirlik={800} />
      </div>
      <Liste t={t} x={1300} y={182} aralik={72} boyut={34} isaret="nokta" genislik={580} ogeler={[
        { bas: K(1, "fasting sugar"), metin: "↓ FASTING SUGAR" },
        { bas: K(1, "insulin and"), metin: "↓ INSULIN" },
        { bas: K(1, "insulin resistance"), metin: "↓ INSULIN RESISTANCE" },
      ]} />
      {t >= tKontrol && (
        <div style={{ position: "absolute", left: 1300, top: 400, opacity: eout(ilerle(t, tKontrol, 0.4)) }}>
          <Hap metin="VS A CONTROL DIET" renk={RENK.gri} boyut={28} />
        </div>
      )}
    </>
  );
};

export default S35;

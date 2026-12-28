// Sahne 12 — 2015 derlemesi: 11 çalışma, küçük ortalama düşüş; alt sayı tohumla ve 12+ haftada daha belirgin.
import React from "react";
import { AdimAkisi, Baslik, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c1 = c[1].bas, c2 = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [90, 40, 1800], [130, 70, 1720])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2015")} />}
      <Baslik t={t} bas={K(0, "11 studies")} bitis={c1 - 0.1} metin="11 STUDIES POOLED" x={860} y={220} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "just under")} bitis={c2 - 0.1} vurgu="UNDER 2" not="points lower · top number" x={560} y={140} genislik={460} />
      <VurguRozet t={t} bas={K(1, "about 1")} bitis={c2 - 0.1} vurgu="≈ 1.5" not="points lower · bottom number" x={1070} y={140} genislik={460} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "bottom number")} metin="BOTTOM NUMBER:" x={860} y={160} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "responded more")} metin="A BIGGER RESPONSE" x={860} y={258} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ opacity: sol(t, 1e9) }}>
        <AdimAkisi t={t} x={860} y={360} boyut={32} numarali={false} adimlar={[
          { bas: K(2, "seed itself"), metin: "WITH THE SEED ITSELF", renk: RENK.altin },
        ]} />
        <AdimAkisi t={t} x={860} y={900} boyut={32} numarali={false} adimlar={[
          { bas: K(2, "at least"), metin: "TRIALS OF 12+ WEEKS", renk: RENK.yesil },
        ]} />
      </div>
    </>
  );
};

export default S12;

// Sahne 42 — miktar: az başla, yavaşça artır.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBir = K(1, "1 teaspoon"), tIki = K(1, "2 tablespoons");
  const tYavas = K(2, "Going slowly"), tKaristir = K(3, "Stir it");
  const aOk = eout(ilerle(t, K(1, "working up"), 0.5)) * sol(t, c[2].bas - 0.1);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(1, "ground flaxseed")} capa={[660, 730]} konum={[1020, 900]} metin="GROUND FLAXSEED" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={c[1].bas} />}
      <Baslik t={t} bas={c[0].bas + 0.3} metin="START SMALL" x={1540} y={190} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tBir} vurgu="1 TSP" not="a day to start" x={1540} y={300} genislik={440} renk={RENK.koyuYesil} bitis={c[2].bas - 0.1} />
      <div style={{ position: "absolute", left: 1540, top: 520, transform: "translateX(-50%)", opacity: aOk,
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, whiteSpace: "nowrap" }}>↓ work up toward</div>
      <VurguRozet t={t} bas={tIki} vurgu="2 TBSP" x={1540} y={580} genislik={440} bitis={c[2].bas - 0.1} />
      <VurguRozet t={t} bas={tYavas} vurgu="GO SLOW" boyut={96} x={1540} y={340} genislik={460} bitis={c[3].bas - 0.1} />
      <Not t={t} bas={K(2, "extra fiber")} metin="Your stomach adjusts to the extra fiber" x={1540} y={530} hiza="orta" genislik={460}
        bitis={c[3].bas - 0.1} />
      <Not t={t} bas={tKaristir} metin="STIR IT INTO" x={1330} y={340} boyut={34} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1330} y={430} genislik={500} aralik={104} isaret="onay" ogeler={[
        { bas: K(3, "oatmeal"), metin: "OATMEAL" },
        { bas: K(3, "yogurt"), metin: "YOGURT" },
        { bas: K(3, "smoothie"), metin: "SMOOTHIE" },
      ]} />
    </>
  );
};

export default S42;

// Sahne 12 — 2018 derlemesi: 28 deneme, 1.924 yetişkin, en az 3 hafta.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "pooled")} capa={[940, 340]} konum={[760, 130]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(0, "2018")} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "28")} vurgu="28" not="randomized trials" x={440} y={720} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "1,924")} vurgu="1,924" not="adults" x={930} y={720} />
      <VurguRozet t={t} bas={K(1, "three weeks")} vurgu="3+ WEEKS" not="length of each trial" x={1460} y={720} renk={RENK.yesil} genislik={460} />
    </>
  );
};

export default S12;

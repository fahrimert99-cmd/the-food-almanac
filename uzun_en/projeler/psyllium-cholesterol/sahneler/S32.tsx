import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Düzen: 16 çalışma, 1.251 yetişkin
const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "regularity")} capa={[1090, 790]} konum={[1610, 900]} metin="PSYLLIUM" renk={RENK.altin} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2022")} />}
      <Baslik t={t} bas={K(0, "regularity")} bitis={K(1, "16 trials") - 0.3} metin="REGULARITY" x={960} y={185} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "16 trials")} vurgu="16" not="trials pooled" x={720} y={120} genislik={280} boyut={90} />
      <VurguRozet t={t} bas={K(1, "1,251")} vurgu="1,251" not="adults" x={1050} y={120} genislik={300} boyut={90} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "chronic")} metin="CHRONIC CONSTIPATION" x={1860} y={165} boyut={62} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(1, "keeps coming")} metin="keeps coming back" x={1860} y={235} boyut={36} renk={RENK.koyuYesil} hiza="sag" font="inter" />
    </>
  );
};

export default S32;

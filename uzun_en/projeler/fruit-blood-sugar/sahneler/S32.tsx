// Sahne 32 — glisemik yük porsiyonu sayar; 10 ve altı düşük; bir bardak karpuz = 8.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const bir = K(2, "One cup");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "normal serving")} bitis={bir - 0.1} metin="NORMAL SERVING" capa={[730, 330]} konum={[900, 180]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={bir} metin="ONE CUP" capa={[730, 330]} konum={[900, 180]} renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "glycemic load")} metin="GLYCEMIC LOAD" x={1470} y={250} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "size")} metin="counts the serving size" x={1470} y={330} boyut={38} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(1, "Ten")} vurgu="≤10 = LOW" x={1470} y={430} boyut={72} genislik={440} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(2, "8")} vurgu={b?.vurgu ?? "8"} not={b?.not} x={1470} y={610} boyut={180} genislik={440} />
    </>
  );
};

export default S32;

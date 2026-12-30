// Sahne 42 — sodyum: ortalama, sınır ve ideal (çubuklar), sonda görsele dönüş
import React from "react";
import { Baslik, CubukGrafik, Etiket, KaynakEtiketi, Kamera, Not, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tG = c[1].bas - 0.1, tD = K(2, "because");
  const g = sol(t, tD - 0.2);
  const ortu = eout(ilerle(t, tG, 0.6)) * g;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(2, "sodium")} capa={[1540, 470]} konum={[1700, 850]} metin="SODIUM" renk={RENK.mercan} />
      </Kamera>
      <div style={{ opacity: sol(t, tG - 0.2) }}>
        <Baslik t={t} bas={K(0, "Why care")} metin="WHY CARE SO MUCH?" x={960} y={150} boyut={100} hiza="orta" renk={RENK.lacivert} />
      </div>
      <Ortu a={0.97 * ortu} />
      {t >= tG && g > 0 && (
        <div style={{ opacity: g }}>
          <Baslik t={t} bas={tG} metin="SODIUM PER DAY" x={960} y={190} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
          <Not t={t} bas={tG + 0.3} metin="milligrams" x={960} y={260} hiza="orta" genislik={400} boyut={30} renk={RENK.gri} />
          <CubukGrafik t={t} bas={K(1, "3,100")} x={330} y={420} w={1260} h={400} maks={3500} cubuklar={[
            { etiket: "US AVERAGE", deger: 3100, metin: "3,100+", renk: RENK.mercan, bas: K(1, "3,100") },
            { etiket: "AHA LIMIT", deger: 2300, metin: "2,300", renk: RENK.altin, bas: K(2, "2,300") },
            { etiket: "IDEAL FOR MOST ADULTS", deger: 1500, metin: "1,500", renk: RENK.yesil, bas: K(2, "1,500") },
          ]} />
        </div>
      )}
      <Baslik t={t} bas={K(2, "affects blood pressure") - 0.0} metin="AFFECTS BLOOD PRESSURE" x={960} y={180} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S42;

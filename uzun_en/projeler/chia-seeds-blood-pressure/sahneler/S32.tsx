// Sahne 32 — kalori kısıtlı diyet; altı ayda kilo kaybı karşılaştırması.
import React from "react";
import { BaslikBlok, Baslik, CubukGrafik, Etiket, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPanel = K(1, "chia group") + 0.4;
  const tChia = K(1, "four pounds"), tKar = K(1, "comparison group"), tAz = K(1, "less than one");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [90, 40, 1820], [160, 80, 1700])}>
        <Etiket t={t} bas={K(1, "chia group")} capa={[700, 640]} konum={[360, 780]} metin="CHIA GROUP" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "reduced-calorie")} satirlar={["REDUCED-", "CALORIE DIET"]} x={60} y={250} boyut={76} />
      <Baslik t={t} bas={K(0, "Everyone")} metin="EVERYONE:" x={60} y={160} boyut={44} renk={RENK.altin} />
      <Panel a={eout(ilerle(t, tPanel, 0.6))} genislik={800} />
      <Baslik t={t} bas={tPanel + 0.1} renk={RENK.lacivert} metin="WEIGHT LOST" x={1590} y={190} boyut={72} hiza="orta" />
      <Baslik t={t} bas={K(1, "six months")} metin="IN SIX MONTHS" x={1590} y={272} boyut={52} hiza="orta" renk={RENK.koyuYesil} />
      {t > tChia - 0.4 && (
        <div style={{ opacity: sol(t, 1e9) }}>
          <CubukGrafik t={t} bas={tChia} x={1320} y={480} w={550} h={340} maks={4.4}
            cubuklar={[
              { etiket: "CHIA", deger: 4, metin: "≈ 4 lb", renk: RENK.yesil, bas: tChia },
              { etiket: "COMPARISON", deger: 0.8, metin: "< 1 lb", renk: RENK.altin, bas: Math.min(tAz, tKar + 0.6) },
            ]} />
        </div>
      )}
    </>
  );
};

export default S32;

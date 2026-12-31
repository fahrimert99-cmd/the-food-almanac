// Sahne 36 — günlük sodyum: sınır, ideal ve Amerikalıların ortalaması (yalnızca anlatımdaki sayılar).
import React from "react";
import { Baslik, CubukGrafik, Etiket, KaynakEtiketi, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t23 = K(0, "2,300"), t15 = K(0, "1,500"), t31 = K(1, "3,100");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "sodium")} capa={[940, 440]} konum={[1070, 165]} metin="SODIUM" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "American Heart")} metin="American Heart Association" />
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={780} />
      <Baslik t={t} bas={0.45} metin="DAILY SODIUM" x={1580} y={190} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <CubukGrafik t={t} bas={t23} x={1270} y={430} w={610} h={370} maks={3300} birimEtiketi="milligrams a day" cubuklar={[
        { etiket: "LIMIT", deger: 2300, metin: "2,300", renk: RENK.altin, bas: t23 },
        { etiket: "IDEAL", deger: 1500, metin: "1,500", renk: RENK.yesil, bas: t15 },
        { etiket: "US AVERAGE", deger: 3100, metin: "3,100+", renk: RENK.mercan, bas: t31 },
      ]} />
    </>
  );
};

export default S36;

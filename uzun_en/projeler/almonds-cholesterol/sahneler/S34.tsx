// Sahne 34 — yaş sınırı: Penn State ortalaması ~50; 65 üstünde doğrudan kanıt az.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = c[3].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1780])}>
        <Etiket t={t} bas={0.4} capa={[1172, 697]} konum={[1070, 475]} metin="ALMONDS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={780} />
      <Baslik t={t} bas={K(0, "Age")} metin="ANOTHER LIMIT: AGE" x={1860} y={180} boyut={68} hiza="sag" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "average age")} bitis={tSon} vurgu="≈ 50" not="average age, Penn State trial" x={1590} y={270} genislik={460} boyut={120} />
      <VurguRozet t={t} bas={K(2, "much less")} bitis={tSon} vurgu="65+" not="much less direct evidence" x={1590} y={540} genislik={460} boyut={100} renk={RENK.mercan} />
      <Baslik t={t} bas={K(3, "may well")} metin="MAY CARRY OVER," x={1860} y={410} boyut={76} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(3, "should not assume")} metin="NOT A GIVEN" x={1860} y={520} boyut={76} hiza="sag" renk={RENK.lacivert} />
      <Not t={t} bas={K(3, "identical") - 0.2} metin="don't assume results are identical" x={1860} y={590} hiza="sag" boyut={32} />
    </>
  );
};

export default S34;

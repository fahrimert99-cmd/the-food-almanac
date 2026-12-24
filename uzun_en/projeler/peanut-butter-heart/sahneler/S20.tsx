// Sahne 20 — ikinci olasılık: yanında gelenler (beyaz ekmek, jöle, kurabiye) ve tek başına fıstık.
import React from "react";
import { BaslikBlok, Etiket, GorselKart, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tTek = c[2].bas, tFark = K(3, "quite different");
  const cikis = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(1, "white bread")} bitis={cikis} capa={[620, 300]} konum={[250, 220]} metin="WHITE BREAD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "jelly")} bitis={cikis} capa={[660, 560]} konum={[220, 800]} metin="JELLY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cookies")} bitis={cikis} capa={[1300, 520]} konum={[1730, 480]} metin="COOKIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "bread is refined")} capa={[620, 300]} konum={[250, 220]} metin="REFINED BREAD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "jelly is sweet")} capa={[660, 560]} konum={[220, 800]} metin="SWEET JELLY" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "company")} bitis={tFark - 0.3} satirlar={["THE COMPANY", "IT KEEPS"]} x={1860} y={170} boyut={84} hiza="sag" />
      <GorselKart t={t} bas={tTek} gorsel="tam/22" kirp={[800, 340, 1200, 640]} x={1695} y={730} w={360} h={270} aci={2} etiket="ON THEIR OWN" />
      <BaslikBlok t={t} bas={tFark} satirlar={["QUITE", "DIFFERENT"]} x={1860} y={170} boyut={96} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S20;

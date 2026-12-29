// Sahne 48 — federal kılavuz (tam yağlı süt ürünü, %10 sınır) ve kardiyologların uyarısı.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const kes = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "full fat dairy")} bitis={kes} capa={[760, 420]} konum={[250, 420]} metin="FULL-FAT DAIRY" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "without added")} bitis={kes} capa={[1300, 560]} konum={[1670, 690]} metin="NO ADDED SUGAR" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "ten percent") - 0.05} vurgu="10%" not="saturated fat cap, share of calories" x={1680} y={250}
        genislik={360} boyut={120} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "Cardiologists")} vurgu="CAUTION" not="from cardiologists" x={250} y={250}
        genislik={380} boyut={80} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "more full fat")} vurgu="MORE" not="full-fat dairy and meat" x={250} y={500}
        genislik={380} boyut={72} />
      <VurguRozet t={t} bas={K(1, "push people")} vurgu="OVER THE CAP?" not="could push some people over" x={1680} y={540}
        genislik={400} boyut={60} renk={RENK.mercan} />
    </>
  );
};

export default S48;

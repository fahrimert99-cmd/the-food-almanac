// Sahne 51 — üçüncü madde: FDA satıştan önce onaylamaz; bazı ürünlerde ağır metal kaygısı.
import React from "react";
import { Etiket, Ikon, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHar = K(2, "Harvard");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(2, "collagen")} capa={[975, 430]} konum={[660, 690]} metin="SOME COLLAGEN PRODUCTS" renk={RENK.altin} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={0.05} bitis={K(1, "F D A") - 0.2} vurgu="3" x={410} y={330} boyut={180} genislik={260} />
      <VurguRozet t={t} bas={K(1, "doesn't")} bitis={tHar - 0.2} vurgu="NOT APPROVED" not="by the FDA before sale" x={420} y={380} boyut={66} renk={RENK.mercan} genislik={480} />
      <KaynakEtiketi t={t} bas={tHar} metin="Harvard T.H. Chan School of Public Health" />
      <Ikon t={t} bas={K(2, "concerns")} ad="uyari" x={1570} y={350} boyut={130} zemin={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "heavy")} vurgu="HEAVY METALS" not="may be in some products" x={1520} y={450} boyut={66} renk={RENK.mercan} genislik={500} />
    </>
  );
};

export default S51;

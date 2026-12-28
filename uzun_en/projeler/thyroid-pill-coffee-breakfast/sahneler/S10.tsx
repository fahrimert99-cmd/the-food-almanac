// Sahne 10 — yüksek TSH'li kadınlar ve emilim testi.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlti = K(1, "Six"), tTest = K(1, "absorption");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "coffee")} bitis={tAlti - 0.2} capa={[640, 590]} konum={[330, 520]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "pill")} capa={[957, 870]} konum={[1220, 920]} metin="THE PILL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "espresso")} bitis={tAlti - 0.2} capa={[1180, 500]} konum={[1640, 560]} metin="ESPRESSO" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "TSH")} bitis={tAlti - 0.3} vurgu="TSH HIGH" not="women taking the pill with coffee" x={420} y={180}
        genislik={520} boyut={90} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tAlti} vurgu="6" not="of those patients" x={240} y={180} genislik={300} />
      <VurguRozet t={t} bas={K(1, "nine")} vurgu="9" not="volunteers" x={580} y={180} genislik={300} renk={RENK.yesil} />
      <VurguRozet t={t} bas={tTest} vurgu="TESTED" not="absorption tests" x={410} y={410} genislik={420} boyut={60} renk={RENK.lacivert} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S10;

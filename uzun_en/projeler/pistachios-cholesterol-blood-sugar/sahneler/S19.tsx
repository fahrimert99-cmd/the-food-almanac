// Sahne 19 — küçük porsiyon daha az yardım etti: LDL yaklaşık %9.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, SP, VurguRozet, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [30, 20, 1860])}>
        <Etiket t={t} bas={K(0, "smaller portion")} capa={[480, 500]} konum={[360, 250]} metin="SMALLER PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "helped less")} capa={[1500, 350]} konum={[1590, 190]} metin="LARGER PORTION" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "9 percent") - 0.05} vurgu="≈ −9%" not="LDL, smaller portion" x={800} y={48} genislik={400}
        boyut={84} renk={RENK.koyuYesil} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S19;

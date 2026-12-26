// Sahne 12: 2003 deneyi. Terazi kadranındaki sahte yazılar küçük yamayla örtülü.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["10 WOMEN", "ONE SITTING"];
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={1037} cy={792} rx={34} ry={9} fill="#EEEBDD" />
          <ellipse cx={1043} cy={890} rx={16} ry={8} fill="#EEEBDD" />
        </svg>
        <Etiket t={t} bas={K(0, "sweet cherries")} capa={[540, 330]} konum={[870, 160]} metin="SWEET CHERRIES" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(0, "2003")} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "10 healthy")} metin={b[0]} x={1500} y={290} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "aged")} metin="healthy, aged 22 to 40" x={1500} y={370} hiza="orta" boyut={34} genislik={600} />
      <VurguRozet t={t} bas={K(0, "10 ounces")} vurgu="≈10 oz" not="of sweet cherries" x={1500} y={460} genislik={440} />
      <Baslik t={t} bas={K(0, "one sitting")} metin={b[1]} x={1500} y={770} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S12;

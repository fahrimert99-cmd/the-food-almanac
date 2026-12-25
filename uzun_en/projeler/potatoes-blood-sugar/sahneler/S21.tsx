// Sahne 21 — kızartma yerine tam tahıl: %19; fırın/haşlama/püre: yaklaşık %4.
import React from "react";
import { CubukGrafik, Etiket, KaynakEtiketi, Kamera, Not, Ortu, Baslik, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tTahmin = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "fries")} bitis={K(0, "19 percent") - 0.4} metin="FRIES" capa={[520, 330]} konum={[300, 190]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "whole grains")} bitis={K(0, "19 percent") - 0.4} metin="WHOLE GRAINS" capa={[880, 520]} konum={[900, 200]} renk={RENK.koyuYesil} />
      </Kamera>
      <Ortu a={0.95 * eout(ilerle(t, K(0, "19 percent") - 0.45, 0.6))} />
      {t > K(0, "19 percent") - 0.3 && (
        <>
          <Baslik t={t} bas={K(0, "19 percent") - 0.3} metin="SWAPPED FOR WHOLE GRAINS" x={960} y={220} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
          <CubukGrafik t={t} bas={K(0, "19 percent")} x={460} y={440} w={1000} h={340} maks={27}
            birimEtiketi="lower diabetes rate"
            cubuklar={[
              { etiket: "FRENCH FRIES", deger: 19, metin: "–19%", renk: RENK.koyuYesil, bas: K(0, "19 percent") },
              { etiket: "BAKED, BOILED, MASHED", deger: 4, metin: "≈ –4%", renk: RENK.altin, bas: K(1, "4 percent") - 0.3 },
            ]} />
          <Not t={t} bas={tTahmin} metin="Statistical estimates, not a diet experiment" x={960} y={885} hiza="orta" genislik={1100} boyut={36} agirlik={800} />
        </>
      )}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S21;

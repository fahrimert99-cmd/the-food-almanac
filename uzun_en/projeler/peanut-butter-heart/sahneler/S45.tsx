// Sahne 45 — eklenen şeker; markaları karşılaştır; az yağlı her zaman daha iyi değil.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSek = K(0, "added sugar"), tAha = K(1, "american heart association"), tNa = K(1, "sodium"), tS = K(1, "added sugar");
  const tFark = K(1, "between brands");
  const tAz = K(2, "reduced fat"), tDeg = K(2, "not automatically better"), tYer = K(2, "what took the place");
  const bit = c[2].bas - 0.2;
  const haplar = [{ bas: tNa, m: "SODIUM", r: RENK.mercan, x: 760 }, { bas: tS, m: "ADDED SUGAR", r: RENK.altin, x: 1100 }];
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={tFark} capa={[400, 500]} konum={[200, 830]} metin="BRAND A" renk={RENK.lacivert} bitis={bit} />
        <Etiket t={t} bas={tFark + 0.25} capa={[1520, 480]} konum={[1610, 830]} metin="BRAND B" renk={RENK.lacivert} bitis={bit} />
      </Kamera>
      <Baslik t={t} bas={tSek} bitis={bit} metin="ADDED SUGAR" x={960} y={105} boyut={92} renk={RENK.lacivert} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.m} style={{ position: "absolute", left: h.x, top: 172, opacity: al * sol(t, bit), transform: `translateX(-50%) scale(${sc})` }}>
            <Hap metin={h.m} renk={h.r} boyut={32} />
          </div>
        );
      })}
      <Baslik t={t} bas={tAz} metin="REDUCED FAT?" x={960} y={105} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tDeg} metin="Not automatically better" x={960} y={172} hiza="orta" genislik={900} boyut={38} agirlik={800} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={tYer} satirlar={["WHAT REPLACED", "THE FAT?"]} x={1550} y={780} boyut={68} hiza="orta" />
      {s.meta.etiket ? null : <KaynakEtiketi t={t} metin="American Heart Association" bas={tAha} bitis={bit} />}
    </>
  );
};

export default S45;

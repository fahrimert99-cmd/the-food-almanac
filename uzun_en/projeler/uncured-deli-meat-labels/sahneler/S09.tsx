// Sahne 9 — 470 ürünlük perakende taraması.
import React from "react";
import { BaslikBlok, Hap, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBenzer = K(1, "Nitrite levels");
  const [sc, al] = pop(t, K(0, "five"), 0.5);
  const haplar = [
    { metin: "CONVENTIONAL", renk: RENK.altin, x: 1245, bas: K(1, "conventional") },
    { metin: "NATURAL / UNCURED", renk: RENK.yesil, x: 1680, bas: K(1, "natural") },
  ];
  const [se, ae] = pop(t, K(1, "similar"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 30, 1800])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "470")} vurgu={b.vurgu!} not={b.not} x={1460} y={125} genislik={420} />
      <div style={{ position: "absolute", left: 1460, top: 390, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, tBenzer - 0.2) }}>
        <Hap metin="5 AMERICAN CITIES" renk={RENK.lacivert} boyut={34} />
      </div>
      <BaslikBlok t={t} bas={tBenzer} satirlar={b.satirlar} x={1460} y={420} boyut={100} hiza="orta" />
      {haplar.map((h) => {
        const [s1, a1] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 700, opacity: a1, transform: `translate(-50%, -50%) scale(${s1})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={27} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1447, top: 700, opacity: ae, transform: `translate(-50%, -50%) scale(${se})`,
        fontFamily: INTER, fontWeight: 800, fontSize: 64, color: RENK.koyuYesil }}>≈</div>
      <Not t={t} bas={K(2, "Some of")} metin="Some natural products: less nitrate" x={1460} y={820} boyut={36} hiza="orta" genislik={760}
        renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S09;

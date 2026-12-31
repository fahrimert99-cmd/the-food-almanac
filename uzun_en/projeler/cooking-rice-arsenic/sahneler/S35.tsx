// Sahne 35 — FDA tahmini: yaşam boyu 100.000 kişide yaklaşık 4 ek vaka.
import React from "react";
import { BaslikBlok, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const aH = eout(ilerle(t, K(0, "lung"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "estimated")} satirlar={b?.satirlar ?? []} x={1500} y={160} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "four")} vurgu={`≈ ${b?.vurgu ?? ""}`} not={b?.not} x={1500} y={360} genislik={520} boyut={150} />
      <div style={{ position: "absolute", left: 1500, top: 635, transform: `translate(-50%, ${(1 - aH) * 12}px)`, opacity: aH }}>
        <Hap metin="LUNG + BLADDER CANCER" renk={RENK.mercan} boyut={28} />
      </div>
      <Not t={t} bas={K(0, "every 100,000")} metin="Over a lifetime, among Americans" x={1500} y={730} hiza="orta" genislik={680} />
      <Not t={t} bas={K(1, "based on")} metin="Based on rice eating when the FDA studied it" x={1500} y={820} hiza="orta" genislik={760}
        boyut={30} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S35;

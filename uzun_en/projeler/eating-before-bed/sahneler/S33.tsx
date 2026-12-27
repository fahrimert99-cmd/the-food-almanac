// Sahne 33 — ACG kılavuzu: yatmadan 2–3 saat önce yemek yok; kanıt düzeyi düşük.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* defter kapağındaki karalama kapatılır */}
        <div style={{ position: "absolute", left: 806, top: 556, width: 76, height: 52,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #9A5844 0%, #9A5844 55%, rgba(154,88,68,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "people with reflux")} capa={[1270, 470]} konum={[1600, 720]} metin="REFLUX" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "avoid meals")} metin="NO MEALS" x={130} y={220} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "within two")} metin="BEFORE BED" x={130} y={350} boyut={110} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "two to three")} vurgu="2–3 HOURS" x={860} y={160} genislik={420} boyut={84} />
      <VurguRozet t={t} bas={K(1, "low quality")} vurgu="LOW" not="quality of that evidence" x={1700} y={130} genislik={340} boyut={96} renk={RENK.mercan} />
    </>
  );
};

export default S33;

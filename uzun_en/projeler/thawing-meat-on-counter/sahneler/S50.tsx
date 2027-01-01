// Sahne 50 — renge değil termometreye bak: kümes hayvanı 165°F, kıyma 160°F.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "not by color"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1840])}>
        <Etiket t={t} bas={K(0, "food thermometer")} capa={[590, 140]} konum={[990, 170]} metin="FOOD THERMOMETER" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1590} y={220} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 1590, top: 400, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="NOT BY COLOR" renk={RENK.mercan} boyut={30} />
      </div>
      <VurguRozet t={t} bas={K(1, "165 degrees")} vurgu="165°F" not="all poultry" x={1590} y={490} genislik={420} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "160 degrees")} vurgu="160°F" not="ground beef · ground pork" x={1590} y={710} genislik={420} />
    </>
  );
};

export default S50;

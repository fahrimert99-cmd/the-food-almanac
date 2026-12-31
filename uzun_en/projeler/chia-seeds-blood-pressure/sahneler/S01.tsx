// Açılış: chia + manşon, 20 kişilik denemede üst sayı
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// ortada, kelimesiyle beliren hap
const PopHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "chia")} capa={[330, 520]} konum={[290, 200]} metin="CHIA" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[1060, 700]} konum={[960, 260]} metin="PRESSURE CUFF" renk={RENK.lacivert} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <PopHap t={t} bas={K(0, "twenty adults")} metin="20 ADULTS · TYPE 2 DIABETES" x={1530} y={200} />
      <BaslikBlok t={t} bas={K(0, "top number")} satirlar={b.satirlar} x={1530} y={330} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "six")} vurgu={b.vurgu!} not={b.not} x={1530} y={420} boyut={170} genislik={520} />
      <PopHap t={t} bas={K(0, "wheat bran")} metin="VS WHEAT BRAN" x={1530} y={790} />
    </>
  );
};

export default S01;

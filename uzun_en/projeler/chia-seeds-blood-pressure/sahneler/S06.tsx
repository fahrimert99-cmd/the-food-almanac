// İki yemek kaşığı: gram, kalori, protein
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

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(0, "tablespoons")} capa={[440, 500]} konum={[270, 240]} metin="CHIA" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "according to")} metin="Harvard T.H. Chan School of Public Health" />
      <BaslikBlok t={t} bas={K(0, "Two")} satirlar={b.satirlar} x={1430} y={190} boyut={100} hiza="orta" />
      <PopHap t={t} bas={K(0, "one ounce")} metin="ABOUT 1 OZ · 28 g" x={1430} y={430} />
      <VurguRozet t={t} bas={K(0, "140")} vurgu={b.vurgu!} not="calories, roughly" x={1210} y={520} boyut={140} genislik={380} />
      <VurguRozet t={t} bas={K(0, "four grams")} vurgu="4 g" not="protein" x={1650} y={520} boyut={140} genislik={380} renk={RENK.yesil} />
    </>
  );
};

export default S06;

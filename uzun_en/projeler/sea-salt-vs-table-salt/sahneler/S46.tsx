// Sahne 46
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])} />
      <H t={t} bas={K(0, "nearly five years")} x={1430} y={140} metin="NEARLY 5 YEARS" renk={RENK.altin} />
      <Baslik t={t} bas={K(0, "substitute")} metin={b.satirlar[0]} x={1430} y={260} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "substitute") + 0.2} metin={b.satirlar[1]} x={1430} y={376} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "14 percent")} vurgu={b.vurgu!} not={b.not} x={1430} y={460} boyut={130} genislik={480} renk={RENK.koyuYesil} />
      <H t={t} bas={K(1, "rural China")} x={1430} y={760} metin="RURAL CHINA TRIAL" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "results may differ")} metin="Results may differ on a typical American diet" x={1430} y={815} hiza="orta" boyut={34} agirlik={800} genislik={640} />
    </>
  );
};

export default S46;

// Sahne 34 — doz ve süre: 10 g üstü, en az 4 hafta; bedeli daha fazla gaz.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "10 grams")} capa={[700, 830]} konum={[900, 420]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={0.2} metin={b.satirlar[0]} x={1470} y={190} boyut={104} hiza="orta" />
      <PopHap t={t} bas={K(0, "above 10")} metin="ABOVE 10 g A DAY" renk={RENK.yesil} x={1470} y={330} />
      <VurguRozet t={t} bas={K(0, "four weeks")} vurgu={b.vurgu!} not={b.not} x={1470} y={400} genislik={520} boyut={120} />
      <PopHap t={t} bas={K(1, "more gas")} metin="TRADE-OFF: MORE GAS" renk={RENK.mercan} x={1470} y={700} />
      <PopHap t={t} bas={K(1, "studies varied")} metin="STUDIES VARIED A LOT" renk={RENK.lacivert} x={1470} y={800} />
    </>
  );
};

export default S34;

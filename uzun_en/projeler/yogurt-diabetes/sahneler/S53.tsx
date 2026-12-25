// Sahne 53 — 65 yaş üstü ve diyabeti olanlar.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (x,y = merkez)
const Pil: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9,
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
const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(0, "pasteurized")} metin="PASTEURIZED" renk={RENK.yesil} capa={[720, 330]} konum={[380, 90]} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "65")} vurgu="65+" not="foodborne illness can hit harder" x={190} y={180} genislik={300} />
      <Pil t={t} bas={K(1, "already have diabetes")} metin="IF YOU HAVE DIABETES" renk={RENK.altin} x={960} y={655} boyut={30} />
      <Pil t={t} bas={K(1, "count")} metin="COUNT THE CARBOHYDRATE" x={520} y={735} />
      <Pil t={t} bas={K(1, "don't change")} metin="NO MEDICINE CHANGES ON YOUR OWN" renk={RENK.mercan} x={1420} y={735} />
    </>
  );
};

export default S53;

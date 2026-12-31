// Sahne 40
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "high sodium")} capa={[420, 640]} konum={[540, 890]} metin="HIGH SODIUM" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "very low sodium")} capa={[1390, 620]} konum={[1390, 890]} metin="VERY LOW SODIUM" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "213 adults")} vurgu="213" not="adults, aged 50 to 75" x={960} y={28} boyut={80} genislik={340} />
      <H t={t} bas={K(0, "one week")} x={530} y={210} metin="1 WEEK" renk={RENK.mercan} />
      <H t={t} bas={K(0, "another")} x={1400} y={210} metin="1 WEEK" renk={RENK.yesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S40;

// Sahne 16 — dokuz saat, 72 ve 86°F; bilgisayar tahminleriyle karşılaştırma.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "computer predictions") - 0.2, 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "thawed the meat")} capa={[420, 700]} konum={[640, 420]} metin="THAWED MEAT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "nine hours")} satirlar={b.satirlar} x={1580} y={220} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "72")} vurgu="72°F" x={1420} y={460} genislik={250} boyut={88} />
      <VurguRozet t={t} bas={K(0, "86")} vurgu="86°F" x={1710} y={460} genislik={250} boyut={88} renk={RENK.mercan} />
      <VurguRozetNot t={t} bas={K(0, "mild room")} metin="MILD ROOM" x={1420} />
      <VurguRozetNot t={t} bas={K(0, "warm one")} metin="WARM ROOM" x={1710} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1565, top: 770, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
          <Hap metin="VS. COMPUTER PREDICTIONS" renk={RENK.koyuYesil} boyut={28} />
        </div>
      )}
    </>
  );
};

const VurguRozetNot: React.FC<{ t: number; bas: number; metin: string; x: number }> = ({ t, bas, metin, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 645, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.lacivert} boyut={24} />
    </div>
  );
};

export default S16;

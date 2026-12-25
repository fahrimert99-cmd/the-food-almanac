import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sahne 42 — etikette "added sugars" satırı: 50 g günlük değer, 10 g yüksek, 2,5 g düşük.
const Pul: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
      fontWeight: 800, fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "sugars line")} capa={[990, 640]} konum={[960, 290]} metin="ADDED SUGAR" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "added sugars")} satirlar={b.satirlar} x={1470} y={150} boyut={92} hiza="orta" />
      <Pul t={t} bas={K(1, "50 grams")} x={1470} y={354} metin="DAILY VALUE: 50 g" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "10 grams")} vurgu="10 g" not="20% of daily value · HIGH" x={1470} y={460} genislik={440} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "two and a half")} vurgu="2.5 g" not="5% of daily value · LOW" x={1470} y={688} genislik={440} renk={RENK.yesil} />
    </>
  );
};

export default S42;

// Sahne 22 — evde ölçülen üst tansiyon +3.1; tuz-su hormonları baskılandı
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(1, "Hormones"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 20, 1850])}>
        <Etiket t={t} bas={K(0, "at home")} capa={[640, 210]} konum={[1180, 130]} metin="HOME READING" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "licorice weeks")} capa={[975, 755]} konum={[1230, 890]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={b?.satirlar ?? []} x={1500} y={240} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "3 points")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1500} y={450} genislik={500} boyut={140} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1500, top: 710, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="SALT + WATER HORMONES" renk={RENK.yesil} boyut={32} />
      </div>
      <Not t={t} bas={K(1, "suppressed")} metin="also suppressed ↓" x={1500} y={790} hiza="orta" boyut={40} agirlik={800} />
    </>
  );
};

export default S22;

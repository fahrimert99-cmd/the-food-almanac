import React from "react";
import { Baslik, BaslikBlok, Etiket, Hap, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Fincandan kalbe akan parçacıklar; sağda başlık ve hedefler
const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sm, am] = pop(t, K(0, "mild stimulant"), 0.5);
  const [ss, as] = pop(t, K(1, "nervous system"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1830])}>
        <Parcaciklar t={t} bas={K(1, "moves into")} kaynak={[460, 500]} hedef={[860, 720]} adet={50} aralik={0.11} tohum="k" />
        <Etiket t={t} bas={K(1, "the vessels")} capa={[1010, 310]} konum={[1420, 440]} metin="VESSELS" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "the heart")} capa={[900, 780]} konum={[1420, 750]} metin="HEART" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.05} satirlar={s.meta.baslik!.satirlar} x={1490} y={180} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1490, top: 415, transform: `translate(-50%, 0) scale(${sm})`,
        opacity: am * (t < K(1, "the vessels") - 0.3 ? 1 : 0) }}>
        <Hap metin="MILD STIMULANT" renk={RENK.altin} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1490, top: 570, transform: `translate(-50%, 0) scale(${ss})`, opacity: as }}>
        <Hap metin="NERVOUS SYSTEM" renk={RENK.altin} boyut={32} />
      </div>
      <Baslik t={t} bas={K(1, "within the hour")} metin="WITHIN THE HOUR" x={1490} y={885} boyut={72} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S06;

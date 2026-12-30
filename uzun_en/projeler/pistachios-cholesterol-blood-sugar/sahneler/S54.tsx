// Sahne 54: kilo — anlamlı değişiklik yok, ama ölçüsüz değil
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sonuc = K(1, "body weight");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        {/* mezuradaki bozuk rakamlar şerit rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={566} y1={685} x2={808} y2={871} stroke="#F3F0E6" strokeWidth={17} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(2, "reassuring")} bitis={K(2, "license") - 0.2} capa={[980, 520]} konum={[380, 380]}
          metin="REASSURING" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(2, "license")} capa={[1300, 600]} konum={[1500, 390]} metin="NOT BY THE BAGFUL" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "weight")} bitis={sonuc - 0.15} metin="WHAT ABOUT WEIGHT?" x={960} y={210} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={sonuc} metin="BODY WEIGHT:" x={960} y={160} boyut={56} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "did not")} metin="NO SIGNIFICANT CHANGE" x={960} y={256} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "analysis")} />}
    </>
  );
};

export default S54;

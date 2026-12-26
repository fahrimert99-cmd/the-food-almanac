// Sahne 20 — likopen birleşik analizi: 42 çalışma, yaklaşık %12 daha düşük risk; ileri evrede bağlantı yok.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, Ikon } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIleri = K(2, "no link");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        {/* büyütecin fazladan sağ sapını kâğıtla örter */}
        <div style={{ position: "absolute", left: 1010, top: 760, width: 380, height: 230,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 76%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "lycopene")} capa={[540, 470]} konum={[540, 190]} metin="LYCOPENE" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "42 studies")} satirlar={["42 STUDIES", "POOLED"]} x={1500} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "12 percent")} vurgu="–12%" not="linked lower risk" x={1500} y={430} genislik={440} boyut={130} />
      <Not t={t} bas={K(1, "Higher intake")} bitis={K(1, "12 percent") - 0.3} metin="Higher intake" x={1500} y={450} hiza="orta" genislik={520} boyut={42} agirlik={800} />
      <Not t={t} bas={K(1, "higher levels")} bitis={K(1, "12 percent") - 0.3} metin="Higher levels in the body" x={1500} y={520} hiza="orta" genislik={520} boyut={42} agirlik={800} />
      <Ikon t={t} bas={tIleri} ad="carpi" x={1500} y={710} zemin={RENK.mercan} />
      <Baslik t={t} bas={tIleri} metin="ADVANCED CANCER:" x={1500} y={808} boyut={56} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "advanced")} metin="NO LINK FOUND" x={1500} y={884} boyut={56} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S20;

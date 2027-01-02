// Sahne 39: döküm demir yemeğe demir katar (20 yemek çalışması).
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        <Parcaciklar t={t} bas={K(0, "adds iron")} kaynak={[570, 720]} hedef={[570, 500]} adet={60} aralik={0.16} kavis={-30} yayilma={560} hedefYayilma={200} />
        <Etiket t={t} bas={K(0, "Cast iron")} bitis={K(1, "In a study") - 0.2} capa={[290, 200]} konum={[700, 150]} metin="CAST IRON PAN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "moist")} capa={[420, 500]} konum={[800, 170]} metin="MOIST + ACIDIC" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cooked longer")} capa={[800, 640]} konum={[1130, 830]} metin="COOKED LONGER" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1480} y={240} boyut={120} hiza="orta" />
      <Not t={t} bas={K(1, "20 foods")} metin="Study of 20 foods" x={1480} y={340} hiza="orta" genislik={600} boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "90 percent") - 0.1} vurgu={b.vurgu!} not={b.not} x={1480} y={430} genislik={540} boyut={150} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={48} />}
    </>
  );
};

export default S39;

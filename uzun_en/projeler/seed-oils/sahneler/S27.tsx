// Sahne 27
import React from "react";
import { Baslik, CubukGrafik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol, eout, ilerle } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  const [sc, al] = pop(t, K(2, "only a link") - 0.1, 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "corn oil")} bitis={b1} capa={[800, 960 - 180]} konum={[1010, 350]} metin="CORN OIL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.3} metin={s.meta.baslik!.satirlar[0]} x={1500} y={190} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "did not reduce") - 0.1} metin={s.meta.baslik!.satirlar[1]} x={1500} y={292} boyut={88} hiza="orta" renk={RENK.mercan} />
      {/* toplam kolesterol düşüşü */}
      <div style={{ opacity: sol(t, b1) }}>
        <Not t={t} bas={K(0, "total cholesterol")} metin="DROP IN TOTAL CHOLESTEROL" x={1500} y={385} hiza="orta" genislik={680} boyut={28}
          renk={RENK.altin} agirlik={800} />
        <CubukGrafik t={t} bas={K(0, "14") - 0.2} x={1180} y={540} w={640} h={300} maks={15} cubuklar={[
          { etiket: "CORN OIL DIET", deger: 14, metin: "≈14%", renk: RENK.altin, bas: K(0, "14") - 0.2 },
          { etiket: "CONTROL", deger: 1, metin: "1%", renk: RENK.lacivert, bas: K(0, "1 percent") - 0.2 },
        ]} />
      </div>
      <Baslik t={t} bas={K(1, "deaths") - 0.2} bitis={b2} metin="DEATHS: NOT REDUCED" x={1500} y={560} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      {/* ilişki: neden-sonuç değil */}
      <Not t={t} bas={K(2, "cholesterol fell")} metin="CHOLESTEROL FELL MORE" x={1500} y={450} hiza="orta" genislik={680} boyut={40} agirlik={800} />
      <Baslik t={t} bas={K(2, "more likely") - 0.1} metin="↓" x={1500} y={555} boyut={80} hiza="orta" renk={RENK.altin} />
      <Not t={t} bas={K(2, "likely to die")} metin="MORE LIKELY TO DIE" x={1500} y={620} hiza="orta" genislik={680} boyut={40} agirlik={800} />
      <div style={{ position: "absolute", left: 1500, top: 770, opacity: al * eout(ilerle(t, 0, 0.1)), transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="ONLY A LINK" renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S27;

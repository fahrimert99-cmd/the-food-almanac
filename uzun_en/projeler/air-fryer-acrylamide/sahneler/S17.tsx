// Sahne 17 — sepete ne koyduğun: paketli atıştırmalık uyarısı, sade yiyecekler.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Img, Kamera, RENK, SP, staticFile, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son1 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 8, 1860])}>
        {/* sahte yazı: hemen üstündeki temiz metal şerit aşağı uzatılarak örtülür */}
        <div style={{ position: "absolute", left: 905, top: 505, width: 190, height: 100, overflow: "hidden",
          maskImage: "radial-gradient(ellipse closest-side, #000 72%, transparent 100%)" }}>
          <Img src={staticFile("img/tam/17.jpg")} style={{ position: "absolute", left: -905, top: -472 * 3.2, width: 1920, height: 1080,
            transform: "scaleY(3.2)", transformOrigin: "0 0" }} />
        </div>
        <Etiket t={t} bas={K(0, "basket")} bitis={son1} capa={[960, 330]} konum={[960, 90]} metin="THE BASKET" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "vegetables")} capa={[400, 340]} konum={[400, 120]} metin="PLAIN VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "fish")} capa={[420, 770]} konum={[400, 570]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "chicken")} capa={[1500, 780]} konum={[1500, 570]} metin="CHICKEN" renk={RENK.yesil} />
      </Kamera>
      {t < son1 + 0.4 && (
        <div style={{ opacity: sol(t, son1) }}>
          <AdimAkisi t={t} x={960} y={900} boyut={30} numarali={false} adimlar={[
            { bas: K(1, "Frozen breaded"), metin: "FROZEN BREADED SNACKS", renk: RENK.altin },
            { bas: K(1, "oil and salt"), metin: "MAY HAVE OIL + SALT", renk: RENK.mercan },
            { bas: K(1, "check the nutrition"), metin: "CHECK NUTRITION FACTS", renk: RENK.yesil },
          ]} />
        </div>
      )}
      <Baslik t={t} bas={K(3, "changes how")} metin="CHANGES HOW IT COOKS" x={1180} y={90} boyut={58} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(3, "does not change")} metin="NOT WHAT YOU PUT IN" x={960} y={900} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S17;

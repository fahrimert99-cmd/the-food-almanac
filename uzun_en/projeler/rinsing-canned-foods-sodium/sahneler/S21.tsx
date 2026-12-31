// Sahne 21 — "no salt added" sodyumsuz demek değil.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        {/* arka plandaki dikey renk ek yeri yumuşatılır */}
        <div style={{ position: "absolute", left: 850, top: 0, width: 330, height: 575,
          background: "linear-gradient(to right, rgba(245,243,235,0) 0%, rgb(245,243,235) 76%, rgb(245,243,235) 86%, rgba(245,243,235,0) 100%)" }} />
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "went in")} bitis={K(2, "The food")} capa={[1045, 830]} konum={[1200, 640]} metin="NO SALT WENT IN" />
        <Etiket renk={RENK.yesil} t={t} bas={K(2, "sodium of its own")} capa={[620, 450]} konum={[980, 300]} metin="ITS OWN SODIUM" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "No salt")} satirlar={b.satirlar} x={1540} y={220} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "sodium free")} vurgu="NOT SODIUM FREE" x={1540} y={490} genislik={580} boyut={64} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "still carry")} metin="The food can still carry some sodium." x={1540} y={760} hiza="orta" genislik={520} />
    </>
  );
};

export default S21;

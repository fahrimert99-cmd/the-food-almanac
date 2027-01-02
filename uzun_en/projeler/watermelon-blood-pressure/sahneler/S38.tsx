// Sahne 38 — meyve suyu yerine parça karpuz
import React from "react";
import { Baslik, BaslikBlok, Etiket, kagit, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tWhole = K(2, "Whole");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* görselin sağdaki keskin kenarı kâğıda yumuşak geçişle kapatılır */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 170px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "several cups")} bitis={tWhole} capa={[420, 330]} konum={[800, 210]} metin="SEVERAL CUPS IN ONE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "sugar")} bitis={tWhole} capa={[440, 520]} konum={[830, 460]} metin="SUGAR COMES TOO" renk={RENK.mercan} />
        <Etiket t={t} bas={tWhole} capa={[790, 720]} konum={[830, 420]} metin="WHOLE PIECES" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "juice")} bitis={tWhole - 0.1} metin="WHAT ABOUT JUICE?" x={1490} y={480} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <BaslikBlok t={t} bas={tWhole} satirlar={s.meta.baslik!.satirlar} x={1490} y={390} boyut={126} hiza="orta" />
      <Not t={t} bas={K(2, "fill you")} metin="Whole pieces fill you up more" x={1490} y={640} hiza="orta" genislik={700} boyut={38} />
    </>
  );
};
export default S38;

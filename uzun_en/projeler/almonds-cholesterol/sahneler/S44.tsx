// Sahne 44 — porsiyonu ölç. Ölçü kabındaki anlamsız rakamlar yamayla örtülür.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(3, "Food and Drug") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [55, 30, 1810])}>
        {/* kap üzerindeki ölçek yazıları */}
        <div style={{ position: "absolute", left: 622, top: 452, width: 250, height: 322, borderRadius: 60,
          background: "#F1F0EA", boxShadow: "0 0 22px 14px #F1F0EA" }} />
        <div style={{ position: "absolute", left: 622, top: 452, width: 250, height: 322, borderRadius: 60,
          background: `radial-gradient(ellipse at 45% 50%, ${kagit(0.9)} 0%, ${kagit(0)} 70%)` }} />
        <Etiket t={t} bas={K(2, "quarter cup")} bitis={cik} capa={[640, 380]} konum={[300, 520]} metin="¼ CUP" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "one ounce")} bitis={cik} capa={[1220, 540]} konum={[1640, 420]} metin="≈ 1 OUNCE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Measure")} satirlar={["MEASURE", "YOUR PORTION"]} x={70} y={190} boyut={76} />
      <VurguRozet t={t} bas={K(3, "one and a half")} vurgu="1½ oz" not="a day: the amount in the FDA nut claim" x={1620} y={230} genislik={460} />
      <Not t={t} bas={K(3, "a bit more")} metin="a bit more than ⅓ cup" x={1620} y={460} hiza="orta" genislik={460} boyut={36} agirlik={800} />
    </>
  );
};

export default S44;

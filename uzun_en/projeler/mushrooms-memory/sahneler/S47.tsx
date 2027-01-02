// Sahne 47 — önce yemek: porsiyon ve haftalık sıklık.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[2].bas - 0.2;
  const tJ = K(2, "Japanese");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 70, 1790], [10, 80, 1760])}>
        {/* sağdaki sert kenarı bilinçli panel yap */}
        <div style={{ position: "absolute", left: 1170, top: 0, width: 750, height: 1080, background: "#F6F3EC",
          borderLeft: `10px solid ${RENK.altin}` }} />
        <Etiket t={t} bas={K(1, "Two portions")} bitis={gecis} capa={[385, 400]} konum={[385, 230]} metin="PORTION 1" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Two portions") + 0.35} bitis={gecis} capa={[900, 400]} konum={[900, 230]} metin="PORTION 2" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "think food")} bitis={K(1, "Two portions") - 0.1} metin="THINK FOOD" x={1550} y={420} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "three quarters")} bitis={gecis} vurgu="≈ ¾ CUP" not="cooked, per portion" x={1550} y={330} genislik={520} />
      <Not t={t} bas={K(1, "realistic goal")} bitis={gecis} metin="a realistic goal" x={1550} y={570} boyut={40} hiza="orta" genislik={520} />
      {t >= tJ && (
        <div style={{ position: "absolute", left: 1550, top: 240, transform: "translateX(-50%)", opacity: eout(ilerle(t, tJ, 0.5)) * sol(t, 1e9) }}>
          <Hap metin="JAPANESE DATA HINT" renk={RENK.altin} />
        </div>
      )}
      <BaslikBlok t={t} bas={K(2, "three or more")} satirlar={["3+ TIMES", "A WEEK?"]} x={1550} y={390} boyut={120} hiza="orta" />
      <Not t={t} bas={K(2, "may matter")} metin="may matter" x={1550} y={610} boyut={40} hiza="orta" genislik={520} />
      <VurguRozet t={t} bas={K(2, "nobody knows")} vurgu="IDEAL?" not="no ideal amount is proven" x={1550} y={700} genislik={460} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S47;

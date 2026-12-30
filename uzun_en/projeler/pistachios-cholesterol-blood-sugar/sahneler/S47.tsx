import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const kucuk = K(2, "A change") - 0.2;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        {/* görselin sağ kenar dikişini kâğıtla kapat */}
        <div style={{ position: "absolute", left: 1060, top: 0, width: 880, height: 1080, background: "linear-gradient(to right, rgba(249,248,241,0) 0px, #F9F8F1 90px)" }} />
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "systolic")} metin="ARM CUFF" capa={[240, 520]} konum={[300, 260]} />
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "pistachios")} metin="PISTACHIOS" capa={[940, 450]} konum={[850, 260]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "top number") - 0.15} satirlar={b.satirlar} x={1500} y={260} boyut={112} hiza="orta" bitis={kucuk} />
      <VurguRozet t={t} bas={K(0, "2 points")} vurgu={b.vurgu!} not={b.not} x={1500} y={360} genislik={440} boyut={130} bitis={kucuk} />
      <Not t={t} bas={K(1, "bottom number")} metin="BOTTOM NUMBER" x={1500} y={660} hiza="orta" genislik={640} boyut={32} agirlik={800} bitis={kucuk} />
      <Not t={t} bas={K(1, "did not")} metin="no significant change" x={1500} y={710} hiza="orta" genislik={640} boyut={38} renk={RENK.mercan} bitis={kucuk} />
      <BaslikBlok t={t} bas={K(2, "small")} satirlar={["SMALL FOR", "ONE PERSON"]} x={1500} y={300} boyut={104} hiza="orta" />
      <Liste t={t} x={1215} y={560} aralik={110} boyut={38} isaret="onay" genislik={660} ogeler={[
        { bas: K(2, "checking your pressure"), metin: "Keep checking pressure" },
        { bas: K(2, "following"), metin: "Follow your treatment" },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S47;

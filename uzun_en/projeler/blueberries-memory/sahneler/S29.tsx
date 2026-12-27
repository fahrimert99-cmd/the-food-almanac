import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Kitap sırtındaki sahte yazı kapatılır
const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const t2 = K(1, "The authors");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [80, 40, 1820], [40, 10, 1880])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={341} y1={452} x2={388} y2={658} stroke="#605d54" strokeWidth={24} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(0, "Language")} bitis={t2 - 0.2} capa={[760, 420]} konum={[760, 420]} metin="LANGUAGE MEMORY" renk={RENK.koyuYesil} boyut={44} />
        <Etiket t={t} bas={K(1, "larger trials")} capa={[1350, 530]} konum={[1690, 530]} metin="LARGER TRIALS" renk={RENK.altin} boyut={36} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <div style={{ opacity: eout(ilerle(t, K(0, "only") - 0.2, 0.5)) * sol(t, t2 - 0.2), position: "absolute", left: 420, top: 530,
        width: 680, padding: "20px 0 24px", background: "#FCF8EC", borderRadius: 26, border: `4px solid ${RENK.altin}`, textAlign: "center" }}>
        <div style={{ position: "relative", height: 140 }}>
          <BaslikBlok t={t} bas={K(0, "only")} satirlar={["ONLY WITH"]} x={340} y={40} boyut={72} hiza="orta" />
          <Not t={t} bas={K(0, "mild")} metin="mild cognitive impairment" x={340} y={90} hiza="orta" boyut={36} agirlik={800} genislik={640} />
        </div>
      </div>
      <Not t={t} bas={K(1, "confirm")} metin="to confirm the findings" x={1690} y={580} hiza="orta" boyut={30} agirlik={800} genislik={380} />
    </>
  );
};

export default S29;

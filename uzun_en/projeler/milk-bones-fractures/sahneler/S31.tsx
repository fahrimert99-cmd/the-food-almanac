// Sahne 31 — 2015 derlemesi: besinden kalsiyum kırık riskiyle ilişkili bulunmadı.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "not linked"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [20, 22, 1880], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "dietary calcium")} capa={[680, 640]} konum={[300, 700]} metin="DIETARY CALCIUM" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2015")} y={130} />}
      <VurguRozet t={t} bas={K(0, "44")} vurgu="44" not="groups of people" x={235} y={290} genislik={340} boyut={130} />
      <div style={{ position: "absolute", left: 1690, top: 340, width: 376, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "16px 8px 22px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1.2, color: RENK.lacivert }}>NOT LINKED</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>with fracture risk</div>
      </div>
      <BaslikBlok t={t} bas={K(1, "More")} satirlar={["MORE ISN'T AUTOMATICALLY BETTER"]} x={960} y={98} boyut={70} hiza="orta" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S31;

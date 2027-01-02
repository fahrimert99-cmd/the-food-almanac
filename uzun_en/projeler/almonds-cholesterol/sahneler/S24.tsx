// Sahne 24 — büyük porsiyon uyarısı: kase solda, sağda rozet + kalori, sonra iki kısa not.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const tOz = K(0, "two and a half"), tKal = K(0, "around 400");
  const tKucuk = K(1, "small"), tMiktar = K(2, "amount can matter"), tHerkes = K(2, "not that everyone");
  const [sK, aK] = pop(t, tKal, 0.55);
  const cikis = c[1].bas - 0.1;
  const aCik = Math.max(0, Math.min(1, (cikis + 0.3 - t) / 0.3));
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 50, 1760])}>
        <Etiket t={t} bas={K(0, "almonds,")} metin="ALMONDS" capa={[530, 400]} konum={[540, 220]} renk={RENK.koyuYesil} />
      </Kamera>
      {b && <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1480} y={170} boyut={104} hiza="orta" />}
      {b?.vurgu && <VurguRozet t={t} bas={tOz} vurgu={b.vurgu} not={b.not} x={1480} y={370} genislik={600} boyut={112} bitis={cikis} />}
      <div style={{ position: "absolute", left: 1480, top: 630, transform: `translate(-50%, 0) scale(${sK})`, opacity: aK * aCik,
        whiteSpace: "nowrap", textAlign: "center", background: RENK.lacivert, borderRadius: 22, padding: "10px 38px 18px", color: "#fff" }}>
        <div style={{ fontFamily: ANTON, fontSize: 76, lineHeight: 1.15 }}>≈ 400 CALORIES</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: "#F0D9A4" }}>BY THE LABEL</div>
      </div>
      <Liste t={t} x={1140} y={410} aralik={112} boyut={38} genislik={740} isaret="nokta" ogeler={[
        { bas: tKucuk, metin: "SMALL, SHORT STUDY", renk: RENK.altin },
        { bas: tMiktar, metin: "AMOUNT CAN MATTER", renk: RENK.yesil },
      ]} />
      <Liste t={t} x={1140} y={634} boyut={38} genislik={760} isaret="carpi" ogeler={[
        { bas: tHerkes, metin: "NOT A TARGET FOR EVERYONE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S24;

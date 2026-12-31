// Sahne 47: güvenlik notu; eczane tezgâhı solda, uyarı metni sağda.
import React from "react";
import { Baslik, BaslikBlok, Etiket, IkonYol, INTER, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop, sol, Ikon } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPot = K(1, "Potassium substitutes"), tAsk = K(2, "Ask your doctor");
  const [sc, al] = pop(t, K(0, "Important"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1840])}>
        <Etiket t={t} bas={K(1, "medicines")} bitis={tAsk - 0.2} capa={[400, 450]} konum={[330, 870]} metin="MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1040, top: 150, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.mercan, borderRadius: 999, padding: "10px 30px 10px 18px",
        color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, whiteSpace: "nowrap" }}>
        <IkonYol ad="uyari" boyut={40} renk="#fff" kalinlik={5} />SAFETY NOTE
      </div>
      <BaslikBlok t={t} bas={tPot} satirlar={s.meta.baslik?.satirlar ?? ["ASK BEFORE", "YOU SWITCH"]} x={1036} y={300} boyut={104} />
      <div style={{ position: "absolute", left: 1040, top: 488, opacity: sol(t, tAsk - 0.2) * pop(t, K(1, "risky"), 0.4)[1],
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>Potassium substitutes: risky with</div>
      <Liste t={t} x={1040} y={560} aralik={92} boyut={36} isaret="nokta" ogeler={[
        { bas: K(1, "kidney"), metin: "KIDNEY DISEASE", renk: RENK.mercan, bitis: tAsk - 0.2 },
        { bas: K(1, "medicines"), metin: "POTASSIUM-HOLDING MEDICINES", renk: RENK.mercan, bitis: tAsk - 0.2 },
        { bas: K(1, "spironolactone"), metin: "SPIRONOLACTONE", renk: RENK.altin, bitis: tAsk - 0.2 },
        { bas: K(1, "some blood pressure"), metin: "SOME BLOOD PRESSURE DRUGS", renk: RENK.altin, bitis: tAsk - 0.2 },
      ]} />
      <Ikon t={t} bas={tAsk} ad="soru" x={1090} y={640} boyut={100} zemin={RENK.koyuYesil} />
      <Baslik t={t} bas={tAsk} metin="ASK YOUR DOCTOR" x={1170} y={610} boyut={58} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "or pharmacist")} metin="OR PHARMACIST" x={1170} y={690} boyut={58} renk={RENK.koyuYesil} />
    </>
  );
};

export default S47;

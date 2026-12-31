// Sahne 61 — kimler dikkat etmeli; FDA uyarısı 40 yaşta başlıyor.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol, INTER } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.4;
  const [sc, al] = pop(t, K(0, "better off"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "skipping it")} capa={[1360, 850]} konum={[1630, 930]} metin="BLACK LICORICE" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={1190} y={130} aralik={82} boyut={38} isaret="nokta" genislik={680} ogeler={[
        { bas: K(0, "high blood pressure"), metin: "HIGH BLOOD PRESSURE", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "heart or"), metin: "HEART DISEASE", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "certain medicines"), metin: "CERTAIN MEDICINES", renk: RENK.mercan, bitis: cikis },
      ]} />
      <div style={{ position: "absolute", left: 1500, top: 500, transform: `translate(-50%, 0) scale(${sc})`,
        opacity: al * sol(t, cikis), background: RENK.lacivert, color: "#fff", borderRadius: 26, padding: "16px 34px",
        textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 34, lineHeight: 1.3, whiteSpace: "nowrap" }}>
        MANY: BETTER TO SKIP IT
      </div>
      <Baslik t={t} bas={K(1, "FDA's caution")} metin="FDA CAUTION" x={1500} y={180} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "age")} vurgu="40+" not="the caution starts here" x={1500} y={260} boyut={150} genislik={440}
        renk={RENK.mercan} />
    </>
  );
};

export default S61;

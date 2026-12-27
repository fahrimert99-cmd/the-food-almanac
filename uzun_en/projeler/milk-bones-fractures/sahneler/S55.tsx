// Sahne 55 — bakım evi denemesi: ek süt ürünü kırıkları üçte bir azalttı, düşmeleri de.
import React from "react";
import { Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "falls") - 0.05, 0.5);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(0, "extra dairy")} capa={[780, 460]} konum={[420, 330]} metin="EXTRA DAIRY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "dairy foods")} capa={[1120, 750]} konum={[1100, 1000 - 90]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "foods")} capa={[1350, 560]} konum={[1330, 330]} metin="YOGURT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "aged-care")} metin="AGED-CARE RESIDENTS" x={60} y={165} boyut={62} renk={RENK.lacivert} />
      <Liste t={t} x={60} y={220} boyut={30} genislik={520} isaret="nokta" aralik={54} ogeler={[
        { bas: K(0, "short on"), metin: "LOW IN CALCIUM + PROTEIN", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(0, "by a third") - 0.1} vurgu="–33%" not="FRACTURES" x={1670} y={270} genislik={360} boyut={120} />
      <div style={{ position: "absolute", left: 1670, top: 520, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.koyuYesil, color: "#fff", borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        FEWER FALLS TOO
      </div>
      <KaynakEtiketi t={t} bas={0.3} metin="BMJ · 2021 trial" y={48} />
    </>
  );
};

export default S55;

// Sahne 33 — NIH'in orta yolu: yardımcı olabilir, tedavi planı değil.
import React from "react";
import { BaslikBlok, Baslik, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* alınlıktaki sahte yazı taş rengiyle örtülür */}
        <div style={{ position: "absolute", left: 448, top: 207, width: 244, height: 47, 
          background: "repeating-linear-gradient(to bottom, #E6DECC 0px, #E6DECC 7px, #CFC6B2 8px, #E6DECC 9px)",
          borderTop: "2px solid #6D665A", borderBottom: "2px solid #6D665A" }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National")} />}
      <Baslik t={t} bas={K(0, "middle view")} metin="A MIDDLE VIEW" x={1440} y={180} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      <BaslikBlok t={t} bas={K(1, "may help")} satirlar={s.meta.baslik!.satirlar} x={1440} y={300} boyut={120} hiza="orta" />
      <Liste t={t} x={1150} y={560} boyut={38} genislik={720} aralik={82} isaret="nokta" ogeler={[
        { bas: K(1, "evidence is limited"), metin: "LIMITED EVIDENCE", renk: RENK.altin, bitis: c[2].bas - 0.1 },
        { bas: K(1, "effects are small"), metin: "SMALL EFFECTS", renk: RENK.altin, bitis: c[2].bas - 0.1 },
      ]} />
      <Liste t={t} x={1150} y={560} boyut={38} genislik={720} aralik={96} isaret="onay" ogeler={[
        { bas: K(2, "possible helper"), metin: "POSSIBLE HELPER" },
      ]} />
      <Liste t={t} x={1150} y={656} boyut={38} genislik={720} isaret="carpi" ogeler={[
        { bas: K(2, "not a treatment"), metin: "NOT A TREATMENT PLAN", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S33;

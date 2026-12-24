// Sahne 23 — 12 hafta sonra A1C iki grupta da iyileşti; aralarında net fark yok.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [10, 8, 1880], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "blood sugar")} bitis={K(1, "There") - 0.15} capa={[350, 640]} konum={[330, 250]} metin="A1C MARKER" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "12")} vurgu={b?.vurgu ?? "12 WKS"} not={b?.not} x={1520} y={110} genislik={420} />
      <BaslikBlok t={t} bas={K(0, "A1C")} satirlar={b?.satirlar ?? ["SAME A1C", "RESULT"]} x={1520} y={420} boyut={100} hiza="orta" />
      <Liste t={t} x={1270} y={630} boyut={34} aralik={74} isaret="onay" genislik={600} ogeler={[
        { bas: K(0, "improved"), metin: "More fruit: improved" },
        { bas: K(0, "both"), metin: "Less fruit: improved" },
      ]} />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <Liste t={t} x={1270} y={800} boyut={34} isaret="nokta" genislik={600} ogeler={[
          { bas: K(1, "no clear"), metin: "No clear difference", renk: RENK.altin },
        ]} />
      </div>
    </>
  );
};

export default S23;

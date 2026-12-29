// Sahne 54 — kırılganlık: oruç aleyhine çalışabilir.
import React from "react";
import { Etiket, Kamera, Liste, Panel, Baslik, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [240, 40, 1800], [260, 70, 1680])}>
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "Frailty")} metin="FRAILTY" capa={[560, 640]} konum={[420, 330]} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "hold back") - 0.3, 0.5))} genislik={860} opak={0.98} />
      <Baslik t={t} renk={RENK.lacivert} bas={K(0, "hold back")} metin="HOLD BACK IF" x={1560} y={250} boyut={76} hiza="orta" />
      <Liste t={t} x={1330} y={340} aralik={100} boyut={34} isaret="nokta" genislik={600} ogeler={[
        { bas: K(1, "already thin"), metin: "Already thin", renk: RENK.altin },
        { bas: K(1, "losing weight"), metin: "Losing weight, not trying", renk: RENK.altin },
        { bas: K(1, "feeling weak"), metin: "Feeling weak", renk: RENK.altin },
        { bas: K(1, "prone to falls"), metin: "Prone to falls", renk: RENK.altin },
      ]} />
      <Baslik t={t} renk={RENK.lacivert} bas={K(1, "fasting may")} metin="FASTING MAY" x={1560} y={800} boyut={60} hiza="orta" />
      <Baslik t={t} bas={K(1, "work against")} metin="WORK AGAINST YOU" x={1560} y={885} boyut={60} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S54;

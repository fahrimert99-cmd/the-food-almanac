// Sahne 57 — doktora ne zaman gidilmeli: uyarı listesi, sonra acil durum.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(0, "see a doctor")} capa={[985, 570]} konum={[960, 330]} metin="SEE A DOCTOR" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Liste t={t} x={56} y={130} aralik={82} boyut={32} isaret="nokta" genislik={640} ogeler={[
        { bas: K(0, "heartburn"), metin: "FREQUENT HEARTBURN", renk: RENK.altin },
        { bas: K(0, "trouble swallowing"), metin: "TROUBLE SWALLOWING", renk: RENK.altin },
        { bas: K(0, "losing weight"), metin: "UNPLANNED WEIGHT LOSS", renk: RENK.altin },
        { bas: K(1, "Chest pain"), metin: "CHEST PAIN", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(1, "sudden")} vurgu="SUDDEN" not="OR CRUSHING CHEST PAIN" x={1660} y={130} renk={RENK.mercan} genislik={390} boyut={76} />
      <VurguRozet t={t} bas={K(1, "calling 911")} vurgu="CALL 911" x={1660} y={320} renk={RENK.mercan} genislik={390} boyut={84} />
    </>
  );
};

export default S57;

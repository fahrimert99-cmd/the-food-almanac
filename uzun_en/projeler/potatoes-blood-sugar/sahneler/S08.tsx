// Sahne 8 — nişasta → glukoz → kan → insülin → kas ve karaciğer.
import React from "react";
import { Etiket, Kamera, AdimAkisi, Parcaciklar, Not, IkonYol, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIns = K(2, "Insulin");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 25, 1840])}>
        {/* zincirdeki kopuk parça ok rozetiyle örtülür */}
        <div style={{ position: "absolute", left: 1433, top: 480, width: 150, height: 150, borderRadius: "50%", background: RENK.kagitAcik,
          border: `4px solid ${RENK.altin}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="ok" boyut={90} renk={RENK.altin} />
        </div>
        <Etiket t={t} bas={K(0, "starch")} capa={[480, 420]} konum={[260, 250]} metin="STARCH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "glucose")} capa={[1690, 550]} konum={[1700, 360]} metin="GLUCOSE" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(0, "breaks")} kaynak={[760, 520]} hedef={[1180, 550]} kavis={-200} adet={20} tohum="kir" />
      </Kamera>
      <AdimAkisi t={t} x={1150} y={180} boyut={38} numarali={false} adimlar={[
        { bas: K(1, "bloodstream"), metin: "BLOODSTREAM", renk: RENK.mercan },
        { bas: K(1, "blood sugar"), metin: "BLOOD SUGAR ↑", renk: RENK.mercan },
      ]} />
      <AdimAkisi t={t} x={1130} y={810} boyut={38} numarali={false} adimlar={[
        { bas: tIns, metin: "INSULIN", renk: RENK.yesil },
        { bas: K(2, "muscles"), metin: "MUSCLES & LIVER", renk: RENK.yesil },
      ]} />
      <Not t={t} bas={K(2, "pancreas")} metin="a hormone from your pancreas" x={1130} y={875} hiza="orta" boyut={32} genislik={800} />
      <Parcaciklar t={t} bas={K(2, "glucose")} kaynak={[1680, 600]} hedef={[1330, 780]} kavis={-40} adet={16} tohum="ins" hedefYayilma={60} />
    </>
  );
};

export default S08;

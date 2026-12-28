// Sahne 55 — diğer uyarı işaretleri: telefon + sağda senkron liste.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const r = RENK.mercan;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1800])}>
        {/* sahte imzayı kâğıtla ört */}
        <div style={{ position: "absolute", left: 1350, top: 895, width: 240, height: 100,
          background: `radial-gradient(ellipse closest-side, ${kagit(1)} 0%, ${kagit(1)} 72%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "See your doctor")} capa={[560, 720]} konum={[300, 900]} metin="CALL YOUR DOCTOR" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={0.2} bitis={gec} metin="ALSO SEE A DOCTOR" x={1120} y={150} boyut={28} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1120} y={210} aralik={74} boyut={36} isaret="nokta" genislik={740} ogeler={[
        { bas: K(0, "vomiting"), metin: "VOMITING", renk: r, bitis: gec },
        { bas: K(0, "fever"), metin: "FEVER", renk: r, bitis: gec },
        { bas: K(0, "lower back pain"), metin: "LOWER BACK PAIN", renk: r, bitis: gec },
        { bas: K(0, "weight loss"), metin: "UNEXPLAINED WEIGHT LOSS", renk: r, bitis: gec },
      ]} />
      <Liste t={t} x={1120} y={220} aralik={96} boyut={36} isaret="nokta" genislik={740} ogeler={[
          { bas: K(1, "self care"), metin: "SELF CARE NOT WORKING", renk: RENK.altin },
          { bas: K(1, "colon cancer"), metin: "COLON CANCER IN FAMILY", renk: RENK.altin },
        ]} />
    </>
  );
};

export default S55;

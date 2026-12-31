// Sahne 33 — ambalajdan yiyeceğe geçiş: kanıt yetersiz, hâlâ araştırılıyor.
import React from "react";
import { AdimAkisi, Baslik, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tStill = K(1, "still being");
  const ara = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "plastic packaging")} capa={[285, 290]} konum={[1090, 150]} metin="PLASTIC" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not enough")} bitis={tStill - 0.2} metin="NOT ENOUGH" x={1530} y={330} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "evidence")} bitis={tStill - 0.2} metin="EVIDENCE" x={1530} y={445} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, tStill - 0.2) }}>
        <AdimAkisi t={t} x={1530} y={620} boyut={28} numarali={false} adimlar={[
          { bas: K(0, "particles"), metin: "PACKAGING", renk: RENK.mercan },
          { bas: K(0, "into food"), metin: "FOOD", renk: RENK.yesil },
        ]} />
      </div>
      <Ikon t={t} bas={K(0, "into food") + 0.3} bitis={ara} ad="soru" x={1530} y={730} zemin={RENK.altin} />
      {t >= K(1, "Laboratory") && (
        <div style={{ opacity: eout(ilerle(t, K(1, "Laboratory"), 0.4)) }}>
          <Not t={t} bas={K(1, "Nebraska")} metin="Nebraska laboratory study" x={1530} y={715} hiza="orta" boyut={36} genislik={620} />
        </div>
      )}
      <BaslikBlok t={t} bas={tStill} satirlar={s.meta.baslik?.satirlar ?? []} x={1530} y={360} boyut={108} hiza="orta" />
    </>
  );
};

export default S33;

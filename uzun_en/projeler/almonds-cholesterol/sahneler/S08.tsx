// Sahne 8 — LDL nedir, birimi ne: videodaki "puan" = mg/dL.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const cikis = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        {/* çizimin sağ kenarını kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 880, top: 0, width: 220, height: 1080,
          background: "linear-gradient(to right, rgba(247,247,238,0), rgb(247,247,238) 44%, rgb(247,247,238) 58%, rgba(247,247,238,0))" }} />
        <Etiket t={t} bas={K(1, "lab report")} capa={[640, 445]} konum={[640, 215]} metin="LAB SAMPLES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "LDL")} satirlar={b.satirlar} x={1450} y={230} boyut={112} hiza="orta" />
      <Not t={t} bas={K(0, "bad cholesterol")} bitis={cikis} metin="often called “bad” cholesterol" x={1450} y={450} hiza="orta"
        genislik={800} boyut={42} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "raise")} bitis={cikis} vurgu="HIGH LDL" not="raises the risk of heart disease" x={1450} y={560}
        genislik={620} boyut={96} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "milligrams")} vurgu="mg/dL" not="milligrams per deciliter · on your lab report" x={1450} y={450}
        genislik={700} boyut={140} />
      <VurguRozet t={t} bas={K(2, "points")} vurgu="“POINTS” = mg/dL" x={1450} y={730} genislik={700} boyut={68} renk={RENK.koyuYesil} />
    </>
  );
};

export default S08;

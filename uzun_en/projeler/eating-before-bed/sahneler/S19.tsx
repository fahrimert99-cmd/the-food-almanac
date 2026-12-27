// Sahne 19 — akşam melatonin yükselir; insülin onunla birlikte çalışmak zorunda.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, Baslik, kagit, kameraYolu, kelimeZamani, eout, ilerle, sol } from "../kutuphane";

// alttaki sahte imzalar
const Yama: React.FC<{ x: number }> = ({ x }) => (
  <div style={{ position: "absolute", left: x - 75, top: 1033, width: 150, height: 40, backgroundColor: kagit(1) }} />
);

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIns = K(1, "Insulin"), tSoru = K(2, "Researchers"), tYe = K(2, "eating"), tZor = K(2, "harder");
  const aCizgi = eout(ilerle(t, K(1, "alongside"), 0.6)) * sol(t, tSoru - 0.3);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        <Yama x={205} /><Yama x={915} />
        <Etiket t={t} bas={K(0, "night")} bitis={tSoru - 0.3} capa={[470, 320]} konum={[660, 420]} metin="NIGHT" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={tYe} capa={[708, 800]} konum={[620, 920]} metin="EATING LATE" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={["MELATONIN", "RISES"]} x={1140} y={220} boyut={132} />
      <Not t={t} bas={K(0, "evening")} metin="in the evening" x={1146} y={450} boyut={40} />
      <div style={{ position: "absolute", left: 1146, top: 540, height: 6, width: 640 * aCizgi, background: RENK.altin, opacity: aCizgi }} />
      <Baslik t={t} bas={tIns} bitis={tSoru - 0.3} metin="+ INSULIN" x={1140} y={640} boyut={96} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "helps move sugar")} bitis={tSoru - 0.3} metin="helps move sugar out of your bloodstream" x={1146} y={715} genislik={640} boyut={38} />
      <Ikon t={t} bas={tSoru} ad="soru" x={1200} y={660} boyut={104} zemin={RENK.altin} />
      <Not t={t} bas={tYe} metin="Eating while melatonin is high:" x={1290} y={610} genislik={560} boyut={36} />
      <Baslik t={t} bas={tZor - 0.35} metin="A HARDER JOB?" x={1140} y={785} boyut={100} renk={RENK.mercan} />
    </>
  );
};

export default S19;

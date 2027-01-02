// Sahne 8 — PFOA: PTFE üretiminde yardımcı; 2005 FDA ölçümü.
import React from "react";
import { AdimAkisi, Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYard = K(0, "processing aid"), tPtfe = K(0, "making PTFE"), t2005 = K(1, "2005"), tFda = K(1, "Food and Drug");
  const tIz = K(1, "leftover traces"), tPpb = K(1, "parts per billion");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={tIz} capa={[800, 645]} konum={[960, 905]} metin="SMALL LEFTOVER TRACES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="PFOA" x={1500} y={210} boyut={170} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tYard} metin="a processing aid" x={1500} y={318} boyut={40} hiza="orta" genislik={600} />
      <AdimAkisi t={t} x={1500} y={440} boyut={36} numarali={false} adimlar={[
        { bas: tPtfe, metin: "PFOA", renk: RENK.mercan }, { bas: K(0, "PTFE"), metin: "PTFE", renk: RENK.yesil }]} />
      <VurguRozet t={t} bas={t2005} vurgu="2005" x={1500} y={540} genislik={420} renk={RENK.koyuYesil} />
      <Not t={t} bas={tFda} metin="FDA scientists" x={1500} y={700} boyut={34} hiza="orta" genislik={600} agirlik={800} />
      <VurguRozet t={t} bas={tPpb} vurgu="PARTS PER BILLION" x={1500} y={775} genislik={600} boyut={58} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={t2005} />}
    </>
  );
};

export default S08;

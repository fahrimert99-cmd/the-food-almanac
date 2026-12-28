// Sahne 24 — tansiyonu yüksek başlayanlar: manşon ve kâse solda, sayılar sağda.
import React from "react";
import { Baslik, Etiket, Kamera, kameraYolu, kelimeZamani, Not, RENK, SP, VurguRozet } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [40, 45, 1800])}>
        <Etiket t={t} bas={K(1, "flaxseed group")} capa={[900, 420]} konum={[860, 180]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "started")} metin="STARTED HIGH" x={1530} y={180} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "saw the most")} metin="FELL MORE" x={1530} y={290} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "140")} bitis={cik} vurgu="140+" not="top number at the start" x={1530} y={400} genislik={480} />
      <VurguRozet t={t} bas={K(1, "about 15")} vurgu="≈ –15" not="points, top number" x={1530} y={380} genislik={480} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "about 7")} vurgu="≈ –7" not="bottom number" x={1530} y={590} genislik={480} />
      <Not t={t} bas={K(1, "from where")} metin="from where they began" x={1530} y={800} hiza="orta" genislik={520} boyut={30} />
      <Not t={t} bas={K(2, "mainly")} metin="MAINLY WITH HIGH READINGS" x={1530} y={870} hiza="orta" genislik={640} boyut={34} renk={RENK.mercan} agirlik={800} />
    </>
  );
};

export default S24;

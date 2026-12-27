// Sahne 27 — yatak tepsisi: kan şekeri hikâyenin yalnızca bir parçası; sırada yaşlı kaslar ve protein.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPratik = K(1, "In the practical part");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(1, "bedtime protein")} capa={[700, 560]} konum={[360, 330]} metin="BEDTIME PROTEIN" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={K(0, "only part")} bitis={tPratik} metin="ONLY PART OF THE STORY" x={960} y={115} boyut={96}
        renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "practical part")} bitis={K(1, "bedtime protein") - 0.3} metin="IN THE PRACTICAL PART" x={960} y={115}
        boyut={84} renk={RENK.lacivert} hiza="orta" />
      <AdimAkisi t={t} x={960} y={120} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "drink"), metin: "PROTEIN DRINK", renk: RENK.yesil },
        { bas: K(1, "may help"), metin: "MAY HELP", renk: RENK.altin },
        { bas: K(1, "older muscles"), metin: "OLDER MUSCLES BUILD PROTEIN", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S27;

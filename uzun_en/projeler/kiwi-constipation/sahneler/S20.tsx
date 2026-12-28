// Sahne 20 — çapraz tasarım: sağda iki dönem, ardından aynı lif miktarı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "kiwis")} capa={[530, 690]} konum={[300, 900]} metin="2 KIWIS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "psyllium dose")} capa={[800, 385]} konum={[460, 180]} metin="PSYLLIUM DOSE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "tried both")} bitis={c2 - 0.35} metin="EACH TRIED BOTH" x={1530} y={360} boyut={76} renk={RENK.lacivert} hiza="orta" />
      {t < c2 + 0.1 && (
        <div style={{ opacity: t < c2 - 0.3 ? 1 : Math.max(0, (c2 + 0.1 - t) / 0.4) }}>
          <AdimAkisi t={t} x={1530} y={500} boyut={28} adimlar={[
            { bas: K(0, "one after"), metin: "4 WEEKS", renk: RENK.yesil },
            { bas: K(0, "four weeks"), metin: "4 WEEKS", renk: RENK.altin },
          ]} />
        </div>
      )}
      <Baslik t={t} bas={c2} metin="SAME FIBER" x={1530} y={330} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "6 grams")} vurgu="≈ 6 g" not="of fiber in each" x={1530} y={440} genislik={420} boyut={140} />
      <Not t={t} bas={K(1, "6 grams") + 0.6} metin="2 kiwis or the psyllium dose" x={1530} y={710} hiza="orta" genislik={600} />
    </>
  );
};

export default S20;

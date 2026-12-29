// Sahne 33 — Harvard kohortları: ~220.000 sağlık çalışanı; süt yağı, karbonhidrata kıyasla net bir riskle bağlı değil.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = K(1, "Overall") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(1, "dairy fat")} capa={[1600, 480]} konum={[1730, 250]} metin="MILK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "dairy fat") + 0.3} capa={[1250, 690]} konum={[1330, 920]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "220,000")} bitis={ikinci} vurgu="≈ 220,000" not="American health professionals" x={960} y={60} genislik={520} />
      <BaslikBlok t={t} bas={K(1, "not clearly")} satirlar={["NOT CLEARLY TIED"]} x={960} y={175} boyut={92} hiza="orta" />
      <Not t={t} bas={K(1, "heart disease")} metin="to more heart disease" x={960} y={235} hiza="orta" genislik={700} boyut={36} />
      <AdimAkisi t={t} x={720} y={915} boyut={28} numarali={false}
        adimlar={[{ bas: K(1, "compared"), metin: "COMPARED WITH CARBOHYDRATES", renk: RENK.lacivert }]} />
    </>
  );
};

export default S33;

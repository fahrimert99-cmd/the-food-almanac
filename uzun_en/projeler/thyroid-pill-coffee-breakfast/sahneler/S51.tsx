// Sahne 51 — değişiklikten sonra TSH kontrolü.
import React from "react";
import { AdimAkisi, Baslik, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "After") - 0.15, uc = K(2, "Try") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={24} />}
      <Baslik t={t} bas={K(0, "recheck")} bitis={uc} metin="RECHECK TSH" x={1370} y={250} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      {t < iki + 0.4 && (
        <Liste t={t} x={1140} y={420} boyut={44} aralik={110} isaret="nokta" ogeler={[
          { bas: K(0, "timing"), metin: "NEW TIMING", renk: RENK.altin, bitis: iki },
          { bas: K(0, "dose"), metin: "NEW DOSE", renk: RENK.altin, bitis: iki },
          { bas: K(0, "pill maker"), metin: "NEW PILL MAKER", renk: RENK.altin, bitis: iki },
        ]} />
      )}
      <VurguRozet t={t} bas={K(1, "six")} bitis={uc} vurgu="6–8" not="weeks after a dose change" x={1370} y={430} genislik={480} boyut={170} />
      <Baslik t={t} bas={K(2, "same pill maker")} metin="SAME PILL MAKER" x={1370} y={360} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "pharmacy switches")} metin="Pharmacy switched it?" x={1370} y={490} boyut={42} hiza="orta" genislik={700} />
      {t > uc && <AdimAkisi t={t} x={1370} y={630} boyut={36} numarali={false} adimlar={[{ bas: K(2, "tell your doctor"), metin: "TELL YOUR DOCTOR", renk: RENK.yesil }]} />}
    </>
  );
};

export default S51;

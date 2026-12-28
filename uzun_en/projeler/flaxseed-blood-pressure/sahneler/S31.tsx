// Sahne 31 — Hollanda çalışması: 12 sağlıklı yetişkin, üç form, farklı zamanlarda; sonra kanda lignan ölçümü.
import React from "react";
import { Baslik, Hap, Ikon, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOlc = K(0, "then measured");
  const kaselar = [
    { bas: K(0, "whole"), metin: "WHOLE", x: 394 },
    { bas: K(0, "crushed"), metin: "CRUSHED", x: 954 },
    { bas: K(0, "ground"), metin: "GROUND", x: 1514 },
  ];
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        {kaselar.map((k) => {
          const [sc, al] = pop(t, k.bas, 0.5);
          return (
            <div key={k.metin} style={{ position: "absolute", left: k.x, top: 880, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
              <Hap metin={k.metin} renk={RENK.altin} boyut={36} />
            </div>
          );
        })}
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "12")} bitis={tOlc - 0.2} vurgu="12" not="healthy adults" x={960} y={120} boyut={110} />
      <Ikon t={t} bas={K(0, "different times")} bitis={tOlc - 0.2} ad="saat" x={1260} y={200} zemin={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "different times") + 0.1} bitis={tOlc - 0.2} metin="DIFFERENT TIMES" x={1325} y={200} boyut={46} renk={RENK.lacivert} />
      <Baslik t={t} bas={tOlc} metin="THEN MEASURED" x={960} y={140} boyut={40} hiza="orta" renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "lignan")} metin="LIGNANS IN THE BLOOD" x={960} y={235} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S31;

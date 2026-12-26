// Sahne 23 — özet: kahve için önce, çay için sonra; ardından demir eksikliğine köprü.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  const tur = eout(ilerle(t, K(0, "hour"), 1.6)) * sol(t, son);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [10, 10, 1890])}>
        {/* kadranda bir saatlik tur */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {tur > 0 && (
            <circle cx={1462} cy={652} r={92} fill="none" stroke={RENK.altin} strokeWidth={20} strokeOpacity={0.85 * sol(t, son)}
              strokeDasharray={`${578 * eout(ilerle(t, K(0, "hour"), 1.6))} 578`} transform="rotate(-90 1462 652)" />
          )}
        </svg>
        <Etiket t={t} bas={K(0, "coffee")} bitis={c[1].bas - 0.2} capa={[330, 660]} konum={[210, 920]} metin="COFFEE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "the hour before")} bitis={son} metin="COFFEE:" x={120} y={150} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "the hour before") + 0.2} bitis={son} metin="HOUR BEFORE" x={120} y={255} boyut={84} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "safer")} bitis={son} metin="looks safer than after" x={124} y={320} boyut={34} />
      <Baslik t={t} bas={K(1, "For tea")} bitis={son} metin="TEA:" x={1100} y={150} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "waiting")} bitis={son} metin="HOUR AFTER" x={1100} y={255} boyut={84} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "helped")} bitis={son} metin="helped" x={1104} y={320} boyut={34} />
      <Not t={t} bas={K(1, "did not erase")} bitis={son} metin="· did not erase the effect" x={1220} y={320} boyut={34} renk={RENK.mercan} />
      <Ikon t={t} bas={K(2, "something")} ad="soru" x={520} y={215} boyut={120} zemin={RENK.altin} />
      <Baslik t={t} bas={K(2, "more important")} metin="BIGGER THAN TIMING" x={630} y={170} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "what low iron")} metin="WHAT LOW IRON CAN HIDE" x={630} y={272} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S23;

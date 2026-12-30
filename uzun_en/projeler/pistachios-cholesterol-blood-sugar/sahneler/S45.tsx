import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [a, b] = s.meta.baslik!.satirlar;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(1, "Pistachios")} metin="PISTACHIOS" capa={[330, 620]} konum={[250, 300]} />
        <Etiket renk={RENK.mercan} t={t} bas={K(1, "refined starch")} metin="REFINED STARCH" capa={[610, 735]} konum={[1070, 850]} />
      </Kamera>
      <Not t={t} bas={K(0, "fair reading")} metin="THE FAIR READING" x={1400} y={235} hiza="orta" genislik={700} boyut={30} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "may nudge")} metin={a} x={1400} y={370} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "blood sugar")} metin="may nudge blood sugar" x={1400} y={455} hiza="orta" genislik={700} boyut={36} />
      <Baslik t={t} bas={K(1, "not a diabetes")} metin={b} x={1400} y={620} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "diabetes treatment")} metin="not a diabetes treatment" x={1400} y={705} hiza="orta" genislik={700} boyut={36} />
    </>
  );
};

export default S45;

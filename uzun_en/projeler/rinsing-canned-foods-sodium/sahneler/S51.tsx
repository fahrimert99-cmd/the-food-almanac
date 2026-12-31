// Sahne 51 — sodyum sınırı olan planına uysun; durulama yardımcıdır. Sağ panel kadranı örter.
import React from "react";
import { BaslikBlok, Hap, Ikon, Kamera, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Rinsing") - 0.2;
  const [sc, al] = pop(t, K(0, "heart failure"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])} />
      <Panel a={1} taraf="sag" genislik={900} opak={0.98} />
      <div style={{ position: "absolute", left: 80, top: 130, transform: `scale(${sc})`, opacity: al * sol(t, gec) }}>
        <Hap metin="HEART FAILURE" renk={RENK.mercan} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={K(0, "sodium limit")} bitis={gec} satirlar={["GIVEN A", "SODIUM LIMIT?"]} x={1860} y={330} boyut={100} hiza="sag" />
      <BaslikBlok t={t} bas={K(0, "follow that plan")} bitis={gec} satirlar={["FOLLOW THAT PLAN"]} x={1860} y={620} boyut={72} hiza="sag"
        renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "helper") - 0.2} satirlar={["RINSING IS", "A HELPER"]} x={1860} y={330} boyut={112} hiza="sag" />
      <Ikon t={t} bas={K(1, "not a replacement")} ad="carpi" x={1810} y={600} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "not a replacement") + 0.1} metin="Not a replacement" x={1730} y={575} boyut={40} hiza="sag" agirlik={800} />
      <Not t={t} bas={K(1, "medicine")} metin="for medicine or advice" x={1860} y={670} boyut={40} hiza="sag" />
    </>
  );
};

export default S51;

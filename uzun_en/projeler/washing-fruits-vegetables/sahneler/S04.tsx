// Sahne 4 — kanal tanıtımı, sonra "neyi yıkayıp atmaya çalışıyorsun?"
import React from "react";
import { Baslik, Kamera, MARKA, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Let's") - 0.1;
  const tHedef = K(1, "the target");
  const pH = eout(ilerle(t, tHedef, 0.9));
  const ad = MARKA.ad.toUpperCase().split(" ");
  const son = ad.pop()!;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1750])}>
        {/* hedef halkası: ürünlerin üstünde */}
        {pH > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g fill="none" stroke={RENK.mercan} strokeWidth={6} opacity={pH}>
              <ellipse cx={935} cy={610} rx={420 - 40 * pH} ry={270 - 30 * pH} strokeDasharray="22 16" />
            </g>
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={gec} metin={ad.join(" ")} x={80} y={230} boyut={108} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "Almanac")} bitis={gec} metin={son} x={80} y={350} boyut={108} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what you're")} metin="WHAT ARE YOU" x={80} y={210} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "wash off")} metin="WASHING OFF?" x={80} y={314} boyut={84} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "answer changes")} metin="THE ANSWER" x={1860} y={170} boyut={76} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "changes")} metin="CHANGES WITH" x={1860} y={260} boyut={76} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={tHedef} metin="THE TARGET" x={1860} y={350} boyut={76} hiza="sag" renk={RENK.mercan} />
    </>
  );
};

export default S04;

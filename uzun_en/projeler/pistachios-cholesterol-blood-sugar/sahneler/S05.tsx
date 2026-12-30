// Sahne 5 — bir ons: avuç içinde fıstık.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sw, aw] = pop(t, K(1, "by weight"), 0.5);
  const tp = K(1, "picture");
  const halka = eout(ilerle(t, tp, 1.0));
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={K(0, "small handful")} capa={[760, 560]} konum={[1190, 660]} metin="SMALL HANDFUL" renk={RENK.altin} boyut={32} />
        {halka > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <ellipse cx={612} cy={540} rx={205} ry={160} fill="none" stroke={RENK.altin} strokeWidth={8}
              strokeDasharray="22 14" opacity={halka} />
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "one ounce")} metin={b.satirlar[0]} x={1480} y={240} boyut={128} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "49")} vurgu={`≈${b.vurgu}`} not={b.not} x={1480} y={350} boyut={150} genislik={400} />
      <div style={{ position: "absolute", left: 1480, top: 810, transform: `translate(-50%, 0) scale(${sw})`, opacity: aw }}>
        <Hap metin="MEASURED BY WEIGHT" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S05;

// Sahne 35 — takviyeler ilacın yerini tutmaz; ilacına devam et.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kutu kenarındaki sahte yazılar için küçük yamalar: [x, y, w, h, açı, renk]
const YAMA: [number, number, number, number, number, string][] = [
  [227, 614, 66, 13, -22, "#EEE8DC"],
  [581, 855, 82, 14, -20, "#EEE8DC"],
  [820, 751, 54, 13, -23, "#EFE4DA"],
];

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(0, "no supplement"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        {YAMA.map(([x, y, w, h, a, r], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 6, background: r, transform: `rotate(${a}deg)` }} />
        ))}
      </Kamera>
      {t < c[1].bas && (
        <>
          <div style={{ position: "absolute", left: 1440, top: 290, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
            <Hap metin="SUPPLEMENTS" renk={RENK.altin} boyut={42} />
          </div>
          <Ikon t={t} bas={K(0, "match")} ad="carpi" x={1440} y={450} boyut={110} zemin={RENK.mercan} />
          <Not t={t} bas={K(0, "match")} metin="not shown to match" x={1440} y={522} hiza="orta" genislik={600} boyut={36} agirlik={800} />
          <div style={{ position: "absolute", left: 1440, top: 610, transform: "translate(-50%,0)", opacity: pop(t, K(0, "medicines"), 0.5)[1] }}>
            <Hap metin="BP MEDICINES" renk={RENK.lacivert} boyut={42} />
          </div>
        </>
      )}
      <BaslikBlok t={t} bas={K(1, "Keep taking")} satirlar={s.meta.baslik!.satirlar} x={1440} y={360} boyut={130} hiza="orta" />
      <Liste t={t} x={1200} y={640} boyut={38} genislik={660} isaret="onay" ogeler={[{ bas: K(1, "prescribed"), metin: "AS PRESCRIBED" }]} />
    </>
  );
};

export default S35;

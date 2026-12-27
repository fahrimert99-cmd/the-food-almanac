// Sahne 34 — AHA doymuş yağ sınırı: kalorinin %6'sı, 2.000 kalorilik günde ~13 g.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const bas6 = K(0, "6 percent");
  const p = eout(ilerle(t, bas6, 1.0));
  const a = eout(ilerle(t, bas6 - 0.2, 0.4));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1760])}>
        <Etiket t={t} bas={K(0, "saturated fat")} capa={[345, 560]} konum={[300, 850]} metin="SATURATED FAT" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Not t={t} bas={K(0, "American Heart Association")} metin="AMERICAN HEART ASSOCIATION" x={1420} y={150} boyut={30} hiza="orta" genislik={800} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "saturated fat")} satirlar={b.satirlar} x={1420} y={270} boyut={104} hiza="orta" />
      {/* kalorinin %6'sı: ölçekli şerit */}
      <div style={{ position: "absolute", left: 1100, top: 530, width: 640, opacity: a, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 34, marginBottom: 12 }}>UNDER 6% OF CALORIES</div>
        <div style={{ height: 46, borderRadius: 12, background: "#E4DDCB", overflow: "hidden" }}>
          <div style={{ width: `${6 * p}%`, height: "100%", background: RENK.mercan }} />
        </div>
      </div>
      <VurguRozet t={t} bas={K(1, "13 grams")} vurgu={b.vurgu!} not={b.not} x={1420} y={670} genislik={520} boyut={130} />
    </>
  );
};

export default S34;

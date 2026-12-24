// Sahne 2 — "ama": antrenman atlanırsa sonuçlar büyük ölçüde kaybolur.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, INTER } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "results"), 0.5));
  const solma = eout(ilerle(t, K(1, "fade") - 0.1, 0.8));
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(1, "training")} capa={[900, 850]} konum={[1310, 910]} metin="NO TRAINING" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "catch") - 0.3} satirlar={s.meta.baslik!.satirlar} x={1460} y={240} boyut={150} hiza="orta" />
      <Ikon t={t} bas={K(1, "Skip")} ad="carpi" x={1460} y={545} zemin={RENK.mercan} />
      {/* "results mostly fade": yazı söylenirken soluklaşır */}
      <div style={{ position: "absolute", left: 1460, top: 640, transform: "translateX(-50%)", opacity: a * (1 - 0.35 * solma),
        fontFamily: INTER, fontWeight: 800, fontSize: 44, color: RENK.lacivert, whiteSpace: "nowrap" }}>RESULTS MOSTLY FADE</div>
    </>
  );
};

export default S02;

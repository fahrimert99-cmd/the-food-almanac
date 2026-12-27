// Sahne 53 — taze/donuk farkı belirsiz; kabin kurutması 4.3; kuru meyvede ilave şeker.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit1 = K(1, "But") - 0.1, bit2 = K(2, "Many") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(2, "sweetened")} capa={[1360, 420]} konum={[1600, 205]} metin="ADDED SUGARS?" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Frozen")} bitis={bit1} satirlar={["FROZEN ≈ FRESH"]} x={70} y={190} boyut={96} />
      <Not t={t} bas={K(0, "meaningfully")} bitis={bit1} metin="No meaningful difference" x={74} y={260} boyut={36} />
      <VurguRozet t={t} bas={K(0, "fridge dip")} bitis={bit1} vurgu="FRIDGE DIP" not="not clear either" x={1660} y={100}
        genislik={400} boyut={66} />
      <VurguRozet t={t} bas={K(1, "4.3") - 0.1} bitis={bit2} vurgu="4.3" not="mg per dry gram" x={960} y={120}
        genislik={420} boyut={130} renk={RENK.mercan} />
      <div style={{ opacity: eout(ilerle(t, K(1, "cabinet-dried"), 0.4)) * sol(t, bit2) }}>
        <Not t={t} bas={K(1, "cabinet-dried")} metin="CABINET-DRIED" x={360} y={170} boyut={46} agirlik={800} />
      </div>
      <BaslikBlok t={t} bas={K(2, "store-bought")} satirlar={["DRIED", "BLUEBERRIES"]} x={70} y={180} boyut={88} />
      <VurguRozet t={t} bas={K(2, "Nutrition")} vurgu="CHECK THE LABEL" not="Nutrition Facts → added sugars" x={960} y={790}
        genislik={680} boyut={66} renk={RENK.koyuYesil} />
    </>
  );
};

export default S53;

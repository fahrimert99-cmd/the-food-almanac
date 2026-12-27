// Sahne 24 — fasulye, soya, kuruyemiş kırmızı etin yerine
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tB = K(1, "beans");
  const aH = eout(ilerle(t, K(0, "comparison"), 0.5)) * sol(t, tB - 0.1);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [40, 70, 1760])}>
        <Etiket t={t} bas={tB} capa={[330, 420]} konum={[230, 230]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "soy")} capa={[960, 440]} konum={[1110, 300]} metin="SOY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "nuts")} capa={[720, 320]} konum={[620, 170]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "red meat")} capa={[900, 800]} konum={[450, 900]} metin="RED MEAT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={780} />
      <div style={{ position: "absolute", left: 1540, top: 300, transform: "translate(-50%,0)", opacity: aH }}>
        <Hap metin="COMPARISON FOODS" renk={RENK.altin} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={tB} satirlar={b.satirlar} x={1860} y={250} boyut={96} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "total")} vurgu="LOWER" not="total and LDL cholesterol" x={1600} y={460} genislik={440} renk={RENK.yesil} />
      <Not t={t} bas={K(1, "came out")} metin={b.not!} x={1860} y={690} hiza="sag" genislik={600} boyut={34} agirlik={800} />
    </>
  );
};
export default S24;

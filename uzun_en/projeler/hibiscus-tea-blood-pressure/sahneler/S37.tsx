// Sahne 37 — fikir 1: damarın gevşemesi (hayvan çalışmaları).
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tR = K(0, "relax");
  const halka = eout(ilerle(t, tR, 0.6)) * sol(t, c[2].bas);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1800])}>
        {/* damar ağzının çevresinde dışa doğru nabız: gevşeme */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: halka }}>
          {[0, 0.5].map((f) => {
            const u = (((t - tR) / 1.8 + f) % 1 + 1) % 1;
            return <ellipse key={f} cx={503} cy={622} rx={100 + 90 * u} ry={122 + 100 * u} transform="rotate(-24 503 622)"
              fill="none" stroke={RENK.koyuYesil} strokeWidth={6} strokeDasharray="16 12" opacity={1 - u} />;
          })}
        </svg>
        <Etiket t={t} bas={K(0, "hibiscus")} bitis={c[1].bas + 1} capa={[1420, 500]} konum={[1710, 280]} metin="HIBISCUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "blood vessels")} capa={[700, 340]} konum={[330, 420]} metin="BLOOD VESSEL" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One idea")} metin="IDEA 1" x={76} y={150} boyut={30} renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={tR} metin="VESSELS RELAX?" x={70} y={245} boyut={100} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={960} y={905} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "limit the calcium"), metin: "LESS CALCIUM", renk: RENK.altin },
        { bas: K(1, "muscle in vessel walls"), metin: "LESS MUSCLE TIGHTENING", renk: RENK.koyuYesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "animal studies")} bitis={c[2].bas - 0.2} vurgu="ANIMALS" not="seen in animal studies" x={1650} y={130} genislik={420} boyut={70} />
      <VurguRozet t={t} bas={K(2, "clue")} vurgu="A CLUE" not="may not carry over to people" x={1630} y={130} genislik={440} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S37;

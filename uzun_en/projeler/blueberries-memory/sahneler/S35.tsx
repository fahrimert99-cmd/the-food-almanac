// Sahne 35 — tahmin: zihinsel yaşlanmada yaklaşık 1,5–2,5 yıl gecikme.
import React from "react";
import { BaslikBlok, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(0, "one and a half");
  const b2 = K(0, "two and a half");
  const b = s.meta.baslik!;
  const X = 1190, W = 620;
  const dolu = (1.5 / 3) * eout(ilerle(t, b1, 0.7)) + (1 / 3) * eout(ilerle(t, b2, 0.7));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])} />
      <Not t={t} bas={K(0, "authors estimated")} metin="THE AUTHORS' ESTIMATE" x={1500} y={130} hiza="orta" agirlik={800} boyut={30} renk={RENK.altin} genislik={700} />
      <BaslikBlok t={t} bas={K(0, "delaying")} satirlar={["DELAYED", "MENTAL AGING"]} x={1500} y={240} boyut={88} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: eout(ilerle(t, b1 - 0.3, 0.4)) }}>
        <rect x={X} y={460} width={W} height={34} rx={17} fill="#E4DCC8" />
        <rect x={X} y={460} width={W * dolu} height={34} rx={17} fill={RENK.yesil} />
        {[0, 1, 2, 3].map((n) => (
          <text key={n} x={X + (n / 3) * W} y={542} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>{n}</text>
        ))}
        <text x={X + W / 2} y={582} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 600, fontSize: 24, fill: RENK.lacivert }}>years</text>
      </svg>
      <Not t={t} bas={b2} metin={b.satirlar[0]} x={1500} y={622} hiza="orta" agirlik={800} boyut={36} genislik={300} />
      <VurguRozet t={t} bas={b2 + 0.1} vurgu={b.vurgu!} not={b.not} x={1500} y={676} genislik={640} boyut={104} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S35;

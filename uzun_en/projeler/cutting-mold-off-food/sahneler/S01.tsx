// Sahne 1: küflü dilim, sağda başlık; lekeden uzağa giden ölçüm.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUzak = K(1, "over an inch");
  const p = eout(ilerle(t, tUzak - 0.1, 0.8));
  const h = eout(ilerle(t, K(1, "mold toxin"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1760])}>
        <Etiket t={t} bas={K(0, "mold")} capa={[570, 500]} konum={[230, 200]} metin="MOLD SPOT" renk={RENK.yesil} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={600} cy={505} r={100} fill="none" stroke={RENK.mercan} strokeWidth={6} strokeDasharray="14 10" opacity={h} />
          {p > 0 && (
            <g stroke={RENK.mercan} strokeWidth={8} strokeLinecap="round">
              <line x1={600} y1={505} x2={600 - 250 * p} y2={505 + 70 * p} />
              <circle cx={600 - 250 * p} cy={505 + 70 * p} r={15} fill={RENK.mercan} />
            </g>
          )}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "know this") - 0.1} satirlar={s.meta.baslik!.satirlar} x={1500} y={300} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "five breads")} metin="A lab test of five breads" x={1500} y={520} hiza="orta" genislik={700} boyut={38} />
      <VurguRozet t={t} bas={tUzak} vurgu="1+ INCH" not="one mold toxin turned up this far away" x={1500} y={620} genislik={520} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "lab test")} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;

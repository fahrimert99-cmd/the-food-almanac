// Sahne 8: yarı boş ve dolu tabak; sağda %48
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const t48 = K(1, "48 percent");
  const dolu = 0.48 * eout(ilerle(t, t48 + 0.2, 1.4));
  const a = eout(ilerle(t, t48, 0.5));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1860])} />
      <BaslikBlok t={t} bas={K(0, "fall short")} satirlar={b.satirlar} x={1615} y={220} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={t48} vurgu={b.vurgu!} not={b.not} x={1615} y={440} genislik={520} boyut={150} />
      <div style={{ position: "absolute", left: 1395, top: 735, width: 440, height: 28, borderRadius: 14, background: "#E4DCC8", opacity: a, overflow: "hidden" }}>
        <div style={{ width: `${dolu * 100}%`, height: "100%", background: RENK.altin }} />
      </div>
      <Not t={t} bas={K(1, "less magnesium")} metin="got less magnesium than" x={1615} y={800} boyut={36} hiza="orta" genislik={620} />
      <Not t={t} bas={K(1, "estimated requirement")} metin="the estimated requirement" x={1615} y={850} boyut={38} hiza="orta" genislik={620} agirlik={800} renk={RENK.koyuYesil} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S08;

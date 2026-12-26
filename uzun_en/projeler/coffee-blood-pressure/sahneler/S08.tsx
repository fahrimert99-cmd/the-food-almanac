// Sahne 8 — 200–300 mg ≈ iki üç küçük fincan.
import React from "react";
import { ANTON, BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// fincan gövdeleri (görsel koordinatı)
const FINCAN = [[362, 738], [605, 672], [832, 598]];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = [K(1, "two") - 0.05, K(1, "two") + 0.2, K(1, "three")];
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        {FINCAN.map(([x, y], i) => {
          const [sc, al] = pop(t, bas[i], 0.45);
          return (
            <div key={i} style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: "50%",
              background: i === 2 ? RENK.altin : RENK.koyuYesil, border: "4px solid #FCF8EC", color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 46, opacity: al, transform: `scale(${sc})`,
              boxShadow: "0 8px 20px rgba(48,40,34,0.3)" }}>{i + 1}</div>
          );
        })}
      </Kamera>
      <KaynakEtiketi t={t} metin="American Heart Association" bas={K(0, "American Heart")} />
      <VurguRozet t={t} bas={K(0, "80")} vurgu="80–100 MG" not="of caffeine in one 8 oz cup" x={1500} y={170} genislik={520} boyut={96} />
      <BaslikBlok t={t} bas={K(1, "that dose")} satirlar={s.meta.baslik!.satirlar} x={1500} y={560} boyut={110} hiza="orta" />
      <Not t={t} bas={K(1, "small cups")} metin={s.meta.baslik!.not!} x={1500} y={770} hiza="orta" genislik={600} boyut={38} />
    </>
  );
};

export default S08;

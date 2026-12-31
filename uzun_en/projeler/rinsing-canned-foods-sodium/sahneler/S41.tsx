// Sahne 41 — 1.000 mg'lık hedefin yaklaşık beşte biri: beş dilimli pay çubuğu.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1000 = K(0, "1,000"), t5 = K(1, "fifth");
  const aC = eout(ilerle(t, t1000 + 0.3, 0.6));
  const aD = eout(ilerle(t, t5, 0.6));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(1, "rinsed half cup")} capa={[320, 440]} konum={[330, 340]} metin="RINSED HALF CUP" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "heart association")} metin="American Heart Association" />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={860} y={150} boyut={90} hiza="orta" />
      <VurguRozet t={t} bas={t1000} vurgu="–1,000" not="mg sodium a day can improve blood pressure for most" x={1560} y={390}
        genislik={460} boyut={130} />
      <div style={{ position: "absolute", left: 130, top: 830, display: "flex", gap: 10, opacity: aC }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ width: 240, height: 66, borderRadius: 12, border: `4px solid ${RENK.lacivert}`, background: RENK.kagitAcik,
            overflow: "hidden", boxSizing: "border-box" }}>
            {i === 0 && <div style={{ width: `${aD * 100}%`, height: "100%", background: RENK.yesil }} />}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 1420, top: 844, opacity: aD, fontFamily: INTER, fontWeight: 800, fontSize: 32,
        color: RENK.koyuYesil, whiteSpace: "nowrap" }}>≈ 1/5 OF 1,000 MG</div>
    </>
  );
};

export default S41;

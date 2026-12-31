import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, INTER, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYari = K(1, "half");
  const a = eout(ilerle(t, tYari, 0.5)), d = eout(ilerle(t, tYari + 0.2, 0.9));
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "quarter teaspoon")} capa={[380, 760]} konum={[210, 520]} metin="¼ TEASPOON" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "iodized table salt")} capa={[790, 560]} konum={[1010, 430]} metin="TABLE SALT" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? "NIH Office of Dietary Supplements"} bas={K(0, "National Institutes")} />
      <BaslikBlok t={t} bas={K(0, "iodized table salt")} satirlar={["IODIZED SALT"]} x={1440} y={250} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "78")} vurgu="78 mcg" not="iodine in a quarter teaspoon" x={1440} y={350} genislik={520} boyut={130} />
      {/* günlük ihtiyacın yaklaşık yarısı */}
      <div style={{ position: "absolute", left: 1120, top: 660, width: 640, opacity: a, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, textAlign: "center" }}>
        <div style={{ fontSize: 36, marginBottom: 18 }}>ROUGHLY HALF A DAY’S NEED</div>
        <div style={{ height: 64, borderRadius: 999, border: `4px solid ${RENK.lacivert}`, background: "#FCF8EC", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${50 * d}%`, background: RENK.yesil }} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 4, background: RENK.lacivert }} />
        </div>
      </div>
    </>
  );
};

export default S24;

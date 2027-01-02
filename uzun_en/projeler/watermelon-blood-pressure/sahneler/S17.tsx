// Sahne 17 — 2023 derlemesi: solda karpuz + ölçüm cihazı, sağda sonuçlar (düşen iki, yükselen bir).
import React from "react";
import { ANTON, BaslikBlok, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle,
  kameraYolu, kelimeZamani } from "../kutuphane";

const Satir: React.FC<{ t: number; bas: number; y: number; ad: string; yon: "asagi" | "yukari" }> = ({ t, bas, y, ad, yon }) => {
  const p = eout(ilerle(t, bas, 0.5));
  if (p <= 0) return null;
  const renk = yon === "asagi" ? RENK.yesil : RENK.mercan;
  return (
    <div style={{ position: "absolute", left: 1200, top: y, width: 640, height: 92, display: "flex", alignItems: "center", gap: 22,
      opacity: p, transform: `translateX(${(1 - p) * 40}px)`, background: "#FCF8EC", border: `3px solid ${renk}`,
      borderRadius: 24, boxShadow: "0 8px 22px rgba(48,40,34,0.16)", boxSizing: "border-box", padding: "0 20px" }}>
      <span style={{ width: 62, height: 62, borderRadius: "50%", background: renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ display: "flex", transform: `rotate(${yon === "asagi" ? 90 : -90}deg)` }}><IkonYol ad="ok" boyut={42} renk="#fff" kalinlik={7} /></span>
      </span>
      <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>{ad}</span>
      <span style={{ marginLeft: "auto", fontFamily: ANTON, fontSize: 34, color: renk }}>{yon === "asagi" ? "LOWER" : "UP"}</span>
    </div>
  );
};

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "watermelon")} capa={[420, 260]} konum={[1010, 250]} metin="WATERMELON" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "blood sugar")} capa={[880, 760]} konum={[1230, 930]} metin="BLOOD SUGAR" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "review")} satirlar={s.meta.baslik?.satirlar ?? []} x={1520} y={190} boyut={94} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "nine")} vurgu="9" not="randomized trials" x={1520} y={375} genislik={360} />
      <Satir t={t} bas={K(0, "lower systolic")} y={590} ad="SYSTOLIC PRESSURE" yon="asagi" />
      <Satir t={t} bas={K(0, "LDL")} y={700} ad="LDL CHOLESTEROL" yon="asagi" />
      <Satir t={t} bas={K(1, "went up")} y={810} ad="FASTING SUGAR" yon="yukari" />
    </>
  );
};

export default S17;

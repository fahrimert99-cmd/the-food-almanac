import React from "react";
import { Etiket, INTER, ANTON, Kamera, kameraYolu, kelimeZamani, RENK, SP, eout, ilerle, sol, VurguRozet, KaynakEtiketi, Liste } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26,
  boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
// Sahne 18 — kereviz ve ıspanaktan korkmalı mı? Hayır.
const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (b: number, bitis = 1e9) => eout(ilerle(t, b, 0.45)) * sol(t, bitis);
  const tKaynak = K(2, "Vegetables");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "celery")} metin="CELERY" capa={[1240, 300]} konum={[1600, 210]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "spinach")} metin="SPINACH" capa={[680, 350]} konum={[300, 220]} renk={RENK.koyuYesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "No")} vurgu="NO" x={270} y={380} genislik={300} boyut={150} renk={RENK.koyuYesil} />
      <div style={{ ...kart, left: 48, top: 640, width: 450, padding: "18px 0 22px", textAlign: "center",
        opacity: gir(K(2, "main source")) }}>
        <div style={{ fontSize: 28, letterSpacing: 2 }}>MAIN DIETARY SOURCE</div>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 68, lineHeight: 1.25, color: RENK.koyuYesil }}>OF NITRATE</div>
      </div>
      <div style={{ ...kart, left: 1420, top: 440, width: 450, height: 370, opacity: gir(K(2, "packaged")) }}>
        <div style={{ padding: "20px 30px", fontSize: 26, letterSpacing: 4, color: RENK.altin }}>PACKAGED WITH</div>
      </div>
      <Liste t={t} x={1450} y={520} aralik={92} boyut={34} isaret="onay" genislik={410} ogeler={[
        { bas: K(2, "fiber"), metin: "Fiber" },
        { bas: K(2, "vitamins"), metin: "Vitamins" },
        { bas: K(2, "protective"), metin: "Protective plant compounds" },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={tKaynak} />
    </>
  );
};
export default S18;

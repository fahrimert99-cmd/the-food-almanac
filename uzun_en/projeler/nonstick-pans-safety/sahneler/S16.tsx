// Sahne 16 — Avustralya ekibi: ışıkla görüntüleme ve parçacık tahmini.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Hap, pop, sol } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEkip = K(0, "Australian"), tIsik = K(0, "light-based"), tHasar = K(0, "damaged");
  const tDok = K(1, "shed"), tSayi = K(1, "2.3 million");
  const [se, ae] = pop(t, tEkip, 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
                <Etiket t={t} bas={tIsik} capa={[560, 415]} konum={[400, 720]} metin="LIGHT-BASED IMAGING" renk={RENK.altin} />
        <Etiket t={t} bas={tHasar} capa={[1100, 700]} konum={[1550, 900]} metin="DAMAGED COATING" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={tDok} kaynak={[1100, 700]} hedef={[1180, 380]} adet={60} aralik={0.06} yayilma={460}
          kavis={-60} renk={RENK.mercan} boyut={6} tohum="s16" hedefYayilma={520} />
      </Kamera>
      <div style={{ position: "absolute", left: 420, top: 760, transform: `translate(-50%, -50%) scale(${se})`,
        opacity: ae * sol(t, tIsik - 0.1), whiteSpace: "nowrap" }}>
        <Hap metin="AUSTRALIAN TEAM" renk={RENK.altin} boyut={32} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <VurguRozet t={t} bas={tSayi} vurgu="≈ 2.3 MILLION" not="micro and nanoplastic particles, estimated" x={1060} y={110}
        genislik={640} boyut={92} />
    </>
  );
};

export default S16;

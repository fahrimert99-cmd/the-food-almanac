// Sahne 20 — denemenin katılımcıları: dört sayı, yemek salonunun üstünde sırayla.
import React from "react";
import { Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sv, av] = pop(t, K(0, "Victoria"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [100, 56, 1720], [160, 90, 1600])} />
      <KaynakEtiketi t={t} bas={K(0, "Sandra Iuliano")} metin="Sandra Iuliano and colleagues" />
      <VurguRozet t={t} bas={K(0, "60 aged-care homes")} vurgu="60" not="aged-care homes" x={300} y={160} genislik={380} />
      <div style={{ position: "absolute", left: 300, top: 410, transform: `translate(-50%, -50%) scale(${sv})`, opacity: av }}>
        <Hap metin="VICTORIA" renk={RENK.koyuYesil} boyut={32} />
      </div>
      <VurguRozet t={t} bas={K(0, "7,195")} vurgu="7,195" not="residents" x={740} y={160} genislik={400} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "average age")} vurgu="86" not="average age" x={1180} y={160} genislik={380} />
      <VurguRozet t={t} bas={K(1, "two thirds")} vurgu="≈ 2/3" not="were women" x={1620} y={160} genislik={380} renk={RENK.koyuYesil} />
    </>
  );
};

export default S20;

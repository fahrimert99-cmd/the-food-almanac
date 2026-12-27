// Sahne 48 — ilaç zamanlaması kuralları (MedlinePlus, FDA).
import React from "react";
import { AbsoluteFill, ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kelimeZamani, pop, sol } from "../kutuphane";

const Kural: React.FC<{ t: number; bas: number; bitis?: number; ilac: string; orta: React.ReactNode; ortaBas: number; diger: string }> = ({
  t, bas, bitis = 1e9, ilac, orta, ortaBas, diger,
}) => {
  const a = eout(ilerle(t, bas, 0.4)) * sol(t, bitis, 0.25);
  const [sc, al] = pop(t, ortaBas, 0.5);
  if (a <= 0) return null;
  const hap = (m: string, renk: string, g: number) => (
    <div style={{ opacity: g, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999,
      padding: "16px 36px", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.murekkep,
      boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{m}</div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 150, display: "flex", justifyContent: "center",
      alignItems: "center", gap: 28, opacity: a }}>
      {hap(ilac, RENK.lacivert, 1)}
      <div style={{ opacity: al, transform: `scale(${sc})`, fontFamily: ANTON, fontSize: 64, color: RENK.mercan, whiteSpace: "nowrap" }}>{orta}</div>
      {hap(diger, RENK.altin, al)}
    </div>
  );
};

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const k1 = s.cumleler[1].bas - 0.15, k3 = s.cumleler[2].bas - 0.15;
  const kc = K(1, "ciprofloxacin") - 0.15;
  return (
    <AbsoluteFill style={{ background: "#F7F5EE" }}>
      {/* görsel küçültülür, kenarları yumuşatılır */}
      <div style={{ position: "absolute", inset: 0,
        maskImage: "linear-gradient(to right, transparent 190px, #000 330px, #000 1590px, transparent 1730px), linear-gradient(to bottom, transparent 225px, #000 360px)",
        maskComposite: "intersect" }}>
        <Kamera gorsel="tam/48" sinirla={false} pencere={[-230 + 15 * ilerle(t, 0, s.sure), -270, 2380 - 30 * ilerle(t, 0, s.sure)]} />
      </div>
      <Etiket t={t} bas={K(1, "dairy")} bitis={k3} capa={[1385, 700]} konum={[1730, 520]} metin="DAIRY" renk={RENK.altin} boyut={32} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Kural t={t} bas={K(0, "calcium carbonate")} bitis={k1} ilac="CALCIUM CARBONATE" ortaBas={K(0, "four hours")}
        orta="← 4+ HOURS →" diger="LEVOTHYROXINE" />
      <Kural t={t} bas={K(1, "Tetracycline")} bitis={kc} ilac="TETRACYCLINE" ortaBas={K(1, "not be taken")} orta="NOT WITH" diger="DAIRY" />
      <Kural t={t} bas={K(1, "ciprofloxacin")} bitis={k3} ilac="CIPROFLOXACIN" ortaBas={K(1, "not with milk")} orta="NOT WITH"
        diger="MILK OR YOGURT ALONE" />
      <Kural t={t} bas={K(2, "Ask")} ilac="YOUR MEDICINE" ortaBas={K(2, "pharmacist")} orta="→" diger="ASK YOUR PHARMACIST" />
    </AbsoluteFill>
  );
};

export default S48;

// Sahne 11
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Panel, VurguRozet, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Konumu x = orta, y = üst olan küçük hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const Deneme: React.FC<{ t: number; bas: number; x: number; no: number }> = ({ t, bas, x, no }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 410, width: 190, height: 200, transform: `scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 18, boxShadow: "0 10px 26px rgba(48,40,34,0.18)",
      textAlign: "center", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
      <div style={{ fontSize: 24, letterSpacing: 3, marginTop: 24 }}>TRIAL</div>
      <div style={{ fontSize: 92, lineHeight: 1.2, color: RENK.altin }}>{no}</div>
    </div>
  );
};

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUc = K(0, "three");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={1020} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={tUc - 0.1} satirlar={["ONLY 3", "TRIALS"]} x={1420} y={180} boyut={104} hiza="orta" />
      {[0, 1, 2].map((i) => <Deneme key={i} t={t} bas={tUc + 0.3 + i * 0.25} x={1100 + i * 225} no={i + 1} />)}
      <Cip t={t} bas={K(0, "randomized")} x={1420} y={640} metin="RANDOMIZED · PLACEBO-CONTROLLED" boyut={26} />
      <VurguRozet t={t} bas={K(0, "151")} vurgu="151" not="older adults" x={1260} y={720} genislik={300} boyut={84} />
      <VurguRozet t={t} bas={K(0, "three countries")} vurgu="3" not="countries" x={1580} y={720} genislik={300} boyut={84} renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(1, "very small")} x={700} y={180} metin="VERY SMALL PILE OF EVIDENCE" renk={RENK.mercan} boyut={30} />
    </>
  );
};

export default S11;

// Sahne 28 — taze kırmızı et: "muhtemelen", kanıt sınırlı; nedensel ise günde 100 g -> %17.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, einout, eout, ilerle,
  kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap etiketi (x, y = merkez).
const ZHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; boyut: number }> = ({
  t, bas, x, y, metin, renk, boyut,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, background: RENK.kagitAcik,
      border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: boyut,
      letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBeef = K(0, "beef"), tPork = K(0, "pork"), tOlasi = K(0, "probably"), tSinirli = K(1, "evidence there"),
    tNeden = K(1, "not been established"), tEger = K(2, "If the link"), t100 = K(2, "100 grams"), tOns = K(2, "about three"),
    tRisk = K(2, "colorectal risk"), t17 = K(2, "17 percent");
  const b = tEger - 0.35;
  const kay = einout(ilerle(t, b, 0.9));
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#EFEFE7" }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-250 * kay}px)` }}>
        <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 0, 1880], [70, 30, 1780])}>
          <Etiket t={t} bas={tBeef} bitis={b} capa={[520, 640]} konum={[300, 890]} metin="BEEF" renk={RENK.mercan} boyut={32} />
          <Etiket t={t} bas={tPork} bitis={b} capa={[1300, 640]} konum={[1150, 890]} metin="PORK" renk={RENK.mercan} boyut={32} />
        </Kamera>
      </div>
      <Panel a={eout(ilerle(t, b, 0.7))} taraf="sag" genislik={800} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tOlasi} bitis={b} metin="PROBABLY CANCER-CAUSING" x={960} y={165} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <div style={{ opacity: sol(t, b) }}>
        <ZHap t={t} bas={tSinirli} x={1620} y={800} metin="HUMAN EVIDENCE: LIMITED" renk={RENK.altin} boyut={28} />
        <ZHap t={t} bas={tNeden} x={1620} y={890} metin="NOT ESTABLISHED" renk={RENK.mercan} boyut={28} />
      </div>
      <Baslik t={t} bas={tEger} metin="IF THE LINK IS CAUSAL" x={1490} y={230} boyut={62} renk={RENK.gri} hiza="orta" />
      <Baslik t={t} bas={t100} metin="100 G A DAY" x={1490} y={360} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tOns} metin="about 3½ ounces" x={1490} y={450} hiza="orta" genislik={600} boyut={40} />
      <Baslik t={t} bas={tRisk} metin="COLORECTAL RISK" x={1490} y={570} boyut={58} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={t17} vurgu="17%" not="possible rise in risk" x={1490} y={640} genislik={460} boyut={140} renk={RENK.mercan} />
    </>
  );
};

export default S28;

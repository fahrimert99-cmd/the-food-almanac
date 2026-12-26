// Sahne 16 — katılımcılar: solda panelde sayılar, sağda kitaplar ve kiraz tabağı açık kalır.
import React from "react";
import { ANTON, INTER, KaynakEtiketi, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// basit kişi simgesi
const Kisi: React.FC<{ renk: string }> = ({ renk }) => (
  <svg width={70} height={100} viewBox="0 0 70 100">
    <circle cx={35} cy={22} r={19} fill={renk} />
    <path d="M4 98 V78 C4 58 17 47 35 47 C53 47 66 58 66 78 V98 Z" fill={renk} />
  </svg>
);

// senkron hap (x,y = merkez)
const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER,
      fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t633 = K(0, "633"), tOn = K(0, "online"), tYas = K(1, "average age"), tErkek = K(1, "nearly four in five");
  const aE = eout(ilerle(t, tErkek, 0.4));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 10, 1860], [40, 40, 1780])} />
      <Panel a={eout(ilerle(t, t633 - 0.5, 0.6))} taraf="sol" genislik={780} opak={0.97} />
      <VurguRozet t={t} bas={t633} vurgu="633" not="people with gout" x={300} y={150} genislik={440} boyut={130} />
      <Cip t={t} bas={tOn} metin="ONLINE · 1 YEAR" x={300} y={445} />
      <VurguRozet t={t} bas={tYas} vurgu="54" not="average age" x={300} y={510} genislik={320} boyut={96} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 80, top: 748, width: 440, display: "flex", justifyContent: "center", gap: 14 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const [sc, al] = pop(t, tErkek + i * 0.14, 0.45);
          return (
            <div key={i} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Kisi renk={i < 4 ? RENK.lacivert : "#C9C3B4"} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 866, width: 440, textAlign: "center", opacity: aE, fontFamily: ANTON,
        fontSize: 50, color: RENK.lacivert }}>NEARLY 4 IN 5 MEN</div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S16;

// Sahne 33 — toplam HCA: marinatlı / marinatsız çubuklar, sayıları söylendikçe yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const b20 = K(0, "56"), m20 = K(0, "under 2"), b40 = K(1, "330"), m40 = K(1, "44"), fark = K(2, "87 percent");
  // 30 dk değerleri anlatımda yok: 20 ile 40 arasında sessizce yükselir
  const baslar = [b20, m20, K(1, "At 40") - 0.2, K(1, "At 40"), b40, m40];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: i % 2 ? "marinated" : "plain", renk: i % 2 ? RENK.yesil : RENK.mercan, bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={116} y={200} boyut={74} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 120, top: 258, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 32, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={b20 - 0.05} cubuklar={cubuklar} x={140} y={420} w={1640} h={370} maks={345} />
      {["20 MIN", "30 MIN", "40 MIN"].map((m, i) => (
        <div key={m} style={{ position: "absolute", left: 140 + (1640 / 3) * (i + 0.5), top: 854, transform: "translateX(-50%)",
          opacity: eout(ilerle(t, baslar[i * 2] - 0.2, 0.4)), fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3,
          color: RENK.lacivert, borderTop: `4px solid ${RENK.altin}`, padding: "4px 120px 0", whiteSpace: "nowrap" }}>{m}</div>
      ))}
      <VurguRozet t={t} bas={fark} vurgu="≈ 87% LESS" not="40 min: marinated vs plain" x={1560} y={140} boyut={72} genislik={440} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 915, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </AbsoluteFill>
  );
};

export default S33;

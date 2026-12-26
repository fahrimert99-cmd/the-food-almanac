// Sahne 43 — beklentiyi düşür: tam beslenmede C vitamini anlamlı fark yaratmadı.
import React from "react";
import { BaslikBlok, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStudy = K(1, "In a 2001"), tFark = K(1, "made no significant"), tBoost = K(2, "The boost"), tTek = K(2, "single meals");
  const HAPLAR = [
    { bas: K(1, "12 people"), metin: "12 PEOPLE" },
    { bas: K(1, "full diet"), metin: "FULL DIET" },
    { bas: K(1, "several days"), metin: "SEVERAL DAYS" },
  ];
  const aK = eout(ilerle(t, tBoost, 0.5));
  const SUTUN = [
    { bas: tTek, ad: "SINGLE MEALS", w: 560, renk: RENK.altin, y: 250 },
    { bas: tBoost + 0.2, ad: "FULL DIET", w: 130, renk: RENK.koyuYesil, y: 340 },
  ];
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [30, 30, 1860], [80, 55, 1760])}>
        <Etiket t={t} bas={K(1, "vitamin C")} bitis={tBoost - 0.2} capa={[1165, 545]} konum={[1180, 845]} metin="VITAMIN C" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tStudy} />}
      <BaslikBlok t={t} bas={K(0, "don't")} bitis={tStudy - 0.15} satirlar={["DON'T EXPECT", "MIRACLES"]} x={960} y={210} boyut={110} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", gap: 22 }}>
        {HAPLAR.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ opacity: al * (1 - eout(ilerle(t, tBoost - 0.3, 0.3))), transform: `scale(${sc})`, background: RENK.kagitAcik,
              border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
              fontSize: 34, letterSpacing: 2, color: RENK.lacivert }}>{h.metin}</div>
          );
        })}
      </div>
      <Baslik t={t} bas={tFark} bitis={tBoost - 0.2} metin="NO SIGNIFICANT DIFFERENCE" x={960} y={335} boyut={88} renk={RENK.mercan} hiza="orta" />
      {/* şematik karşılaştırma: sayı yok */}
      {aK > 0 && (
        <div style={{ position: "absolute", left: 440, top: 140, width: 1040, height: 290, opacity: aK, background: "#FCF8EC",
          border: `3px solid ${RENK.lacivert}`, borderRadius: 26, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
          <div style={{ position: "absolute", left: 40, top: 26, fontSize: 30, letterSpacing: 3 }}>VITAMIN C BOOST</div>
          <div style={{ position: "absolute", right: 36, top: 30, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
          {SUTUN.map((c) => {
            const p = eout(ilerle(t, c.bas, 0.8));
            return (
              <div key={c.ad} style={{ position: "absolute", left: 40, top: c.y - 150, height: 60, display: "flex", alignItems: "center", opacity: Math.min(1, p * 3) }}>
                <div style={{ width: 300, fontSize: 30 }}>{c.ad}</div>
                <div style={{ width: c.w * p, height: 52, borderRadius: 10, background: c.renk }} />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default S43;

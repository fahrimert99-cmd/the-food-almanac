// Sahne 17 — 2017 havuz analizi: 18 çalışma, 337 kişi, günde en az 100 mg glisirizin.
import React from "react";
import { ANTON, AltSis, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani,
  pop, sayac } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[1].bas - 0.1;
  const [s1, a1] = pop(t, K(0, "18 studies"), 0.5);
  const [s2, a2] = pop(t, K(0, "337 people"), 0.5);
  const cik = 1 - eout(ilerle(t, bitis, 0.35));
  const kart = (sc: number, al: number, x: number, sayi: string, ad: string) => (
    <div style={{ position: "absolute", left: x, top: 110, width: 340, transform: `translate(-50%,0) scale(${sc})`, opacity: al * cik,
      textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "4px 0 16px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 110, color: RENK.koyuYesil, lineHeight: 1.1 }}>{sayi}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ad}</div>
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [100, 60, 1720])}>
        {/* kitap kapağındaki sahte yazı kapak rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1090, top: 215, width: 160, height: 80, transform: "rotate(25deg)",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F5F1E4 0%, #F5F1E4 68%, rgba(245,241,228,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "sweet compound")} capa={[850, 390]} konum={[300, 300]} metin="LICORICE" renk={RENK.altin} />
      </Kamera>
      <AltSis a={0.35} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      {kart(s1, a1, 990, sayac(t, K(0, "18 studies"), 18, 0.8), "STUDIES")}
      {kart(s2, a2, 1360, sayac(t, K(0, "337 people"), 337, 0.9), "PEOPLE")}
      <VurguRozet t={t} bas={K(1, "100 milligrams")} vurgu="≥ 100 mg" not="glycyrrhizin a day, regular intake" x={1500} y={120}
        genislik={520} />
    </>
  );
};

export default S17;

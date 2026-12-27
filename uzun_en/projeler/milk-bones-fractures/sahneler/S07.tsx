import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Menopoz: östrojen düşer, yıkım yapımı geçer (temsili çubuklar)
const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOst = K(0, "estrogen");
  const pPanel = eout(ilerle(t, tOst - 0.3, 0.6));
  const cubuk = [
    { ad: "REMOVED", renk: RENK.mercan, h: 290, bas: K(0, "removed"), x: 130 },
    { ad: "REPLACED", renk: RENK.yesil, h: 160, bas: K(0, "replaced"), x: 420 },
  ];
  const aI = eout(ilerle(t, K(0, "tips"), 0.5));
  const [sm, am] = pop(t, K(1, "Men"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "women")} bitis={tOst - 0.3} capa={[540, 540]} konum={[540, 80]} metin="BONE" renk={RENK.altin} />
      </Kamera>
      {/* sol kesit tam örtülür */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 965, opacity: pPanel,
        background: `linear-gradient(to right, ${kagit(1)} 0%, ${kagit(1)} 95%, ${kagit(0)} 100%)` }} />
      <Baslik t={t} bas={K(0, "several years")} metin="FOR SEVERAL YEARS" x={340} y={400} boyut={28} renk={RENK.gri}
        font="inter" aralik={2} />
      <Baslik t={t} bas={tOst} metin="ESTROGEN DROPS" x={80} y={190} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "menopause")} metin="AT MENOPAUSE" x={84} y={290} boyut={60} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 90, top: 380, opacity: aI, fontFamily: INTER, fontWeight: 800, fontSize: 22,
        letterSpacing: 2, color: RENK.altin, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "4px 18px",
        background: "#FCF6E6" }}>ILLUSTRATIVE</div>
      <div style={{ position: "absolute", left: 100, top: 820, width: 560, height: 4, background: RENK.murekkep, opacity: aI }} />
      {cubuk.map((b) => {
        const p = eout(ilerle(t, b.bas, 0.9));
        return (
          <React.Fragment key={b.ad}>
            <div style={{ position: "absolute", left: b.x, top: 820 - b.h * p, width: 210, height: b.h * p, background: b.renk,
              borderRadius: "12px 12px 0 0" }} />
            <div style={{ position: "absolute", left: b.x, width: 210, top: 834, textAlign: "center", opacity: p, fontFamily: ANTON,
              fontSize: 42, color: b.renk }}>{b.ad}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 690, top: 560, transform: `scale(${sm})`, opacity: am, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2,
        whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>MEN TOO</div>
    </>
  );
};

export default S07;

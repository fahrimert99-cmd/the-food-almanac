// Sahne 27 — Rush çalışması: 38 kişi, kivili ve kivisiz üçer hafta.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, renk: string, x: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 850, width: 560, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        textAlign: "center", background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 0",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1.5, color: RENK.murekkep,
        boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "kiwi daily")} metin="KIWI" renk={RENK.yesil} capa={[1300, 470]} konum={[1640, 340]} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "38")} vurgu="38" not="healthy adults over 60" x={230} y={200} genislik={360} boyut={130} />
      {hap(K(1, "three weeks eating"), "3 WEEKS WITH KIWI", RENK.yesil, 650)}
      {hap(K(1, "three weeks without"), "3 WEEKS WITHOUT", RENK.altin, 1270)}
      {(() => {
        const [sc, al] = pop(t, K(1, "usual diets"), 0.5);
        return (
          <div style={{ position: "absolute", left: 960, top: 770, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.lacivert, borderRadius: 999, padding: "8px 26px", color: "#fff",
            fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>on their usual diets</div>
        );
      })()}
    </>
  );
};

export default S27;

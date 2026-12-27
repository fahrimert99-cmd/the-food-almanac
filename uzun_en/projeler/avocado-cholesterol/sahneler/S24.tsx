// Sahne 24 — Penn State: tüm yemek verildi; 45 yetişkin, üç diyet, her biri beşer hafta.
import React from "react";
import { BaslikBlok, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tUc = K(2, "three");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 20, 1810])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "provided all")} satirlar={b.satirlar} x={600} y={170} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "45 adults")} vurgu="45" not="adults with overweight or obesity" x={1540} y={130} genislik={520} boyut={130} />
      <VurguRozet t={t} bas={K(1, "averaging")} vurgu="45" not="average age, range was wide" x={1540} y={390} genislik={520} boyut={100}
        renk={RENK.koyuYesil} />
      {[0, 1, 2].map((i) => {
        const [sc, al] = pop(t, tUc + i * 0.25, 0.5);
        const [sh, ah] = pop(t, K(2, "five weeks") + i * 0.15, 0.45);
        return (
          <div key={i} style={{ position: "absolute", left: 1210 + i * 225, top: 690, width: 210, height: 170, boxSizing: "border-box",
            opacity: al, transform: `scale(${sc})`, textAlign: "center", paddingTop: 22, background: "#FCF8EC",
            border: `3px solid ${RENK.lacivert}`, borderRadius: 22, fontFamily: INTER, color: RENK.lacivert }}>
            <div style={{ fontWeight: 800, fontSize: 36 }}>DIET {i + 1}</div>
            <div style={{ marginTop: 18, opacity: ah, transform: `scale(${sh})`, fontWeight: 800, fontSize: 30, color: RENK.altin }}>5 WEEKS</div>
          </div>
        );
      })}
    </>
  );
};

export default S24;

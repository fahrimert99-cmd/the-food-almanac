// Sahne 12 — yıkama: pişmiş tanedeki arsenik üzerinde çok az etki (FDA).
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKars = K(2, "compared");
  const tAz = K(1, "minimal effect");
  const [sm, am] = pop(t, tAz, 0.55);
  const satirlar = [
    { bas: K(2, "rinsed"), metin: "RINSED  vs  UNRINSED" },
    { bas: K(2, "several kinds"), metin: "SEVERAL KINDS OF RICE" },
    { bas: K(2, "different amounts"), metin: "DIFFERENT WATER AMOUNTS" },
  ];
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "rinsing rice")} capa={[560, 500]} konum={[1090, 560]} bitis={tKars - 0.3} metin="RICE" renk={RENK.koyuYesil} />
      </Kamera>
      {/* sağ panel: bilek ve tezgâhın kesik kenarı da yumuşar */}
      <Panel a={eout(ilerle(t, 0.1, 0.5))} genislik={900} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Scientists")} />}
      <Baslik t={t} bas={K(0, "rinsing")} metin={b.satirlar[0]} x={1480} y={220} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1480, top: 370, transform: `translate(-50%, -50%) scale(${sm})`, opacity: am,
        width: 560, textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "14px 0",
        fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>{b.not}</div>
      {satirlar.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: 1200, top: 500 + i * 108, width: 560, opacity: al * sol(t, 1e9),
            transform: `scale(${sc})`, display: "flex", alignItems: "center", gap: 18, fontFamily: INTER, fontWeight: 800,
            fontSize: 30, letterSpacing: 1, color: RENK.murekkep, whiteSpace: "pre" }}>
            <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.koyuYesil, display: "flex", alignItems: "center",
              justifyContent: "center", flex: "none" }}><IkonYol ad="onay" boyut={32} renk="#fff" /></span>
            {o.metin}
          </div>
        );
      })}
    </>
  );
};

export default S12;

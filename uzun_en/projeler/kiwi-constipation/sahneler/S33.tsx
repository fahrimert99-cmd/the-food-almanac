// Sahne 33 — laboratuvarda şişme karşılaştırması (oranlar anlatımdan).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  const b1 = K(1, "more water");
  const a = eout(ilerle(t, K(0, "kiwi fiber") - 0.2, 0.5)) * sol(t, b1 - 0.2);
  const cubuk = [
    { ad: "KIWI", oran: 1.5, bas: K(0, "swelled"), renk: RENK.yesil },
    { ad: "PSYLLIUM", oran: 1, bas: K(0, "psyllium"), renk: RENK.altin },
    { ad: "APPLE", oran: 0.24, bas: K(0, "apple fiber"), renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(0, "kiwi fiber")} bitis={b1 - 0.2} capa={[700, 720]} konum={[940, 450]} metin="KIWI" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={900} />
      <BaslikBlok t={t} bas={0.4} satirlar={m.satirlar} x={1480} y={190} hiza="orta" boyut={104} />
      <div style={{ opacity: a }}>
        {cubuk.map((c, i) => {
          const p = eout(ilerle(t, c.bas, 0.9));
          return (
            <div key={c.ad} style={{ position: "absolute", left: 1180, top: 310 + i * 130, opacity: p > 0 ? 1 : 0 }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>{c.ad}</div>
              <div style={{ marginTop: 8, width: 360 * c.oran * p, height: 50, borderRadius: 10, background: c.renk }} />
            </div>
          );
        })}
      </div>
      <VurguRozet t={t} bas={K(0, "one and a half")} vurgu={m.vurgu!} not={m.not} x={1480} y={715} genislik={420} boyut={92} bitis={K(0, "six times") - 0.15} />
      <VurguRozet t={t} bas={K(0, "six times")} vurgu="6×+" not="vs apple fiber, in lab tests" x={1480} y={715} genislik={420} boyut={92} renk={RENK.koyuYesil} bitis={b1 - 0.2} />
      <BaslikBlok t={t} bas={K(1, "softer")} satirlar={["SOFTER,", "BULKIER STOOL?"]} x={1480} y={400} hiza="orta" boyut={82} />
      <Not t={t} bas={b1} metin="More water held in the gut can mean:" x={1480} y={290} hiza="orta" genislik={700} boyut={30} />
      <div style={{ position: "absolute", left: 1480, top: 640, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "beaker"), 0.5)),
        whiteSpace: "nowrap", fontFamily: ANTON, fontSize: 48, color: "#fff", background: RENK.mercan, borderRadius: 999, padding: "10px 40px" }}>
        A BEAKER IS NOT A PERSON
      </div>
    </>
  );
};

export default S33;

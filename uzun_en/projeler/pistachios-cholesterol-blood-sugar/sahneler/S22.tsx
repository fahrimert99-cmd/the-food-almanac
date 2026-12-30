// Sahne 22 — havuzlanmış sonuçlar: LDL, toplam kolesterol, trigliserit, HDL.
import React from "react";
import { AbsoluteFill, ANTON, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Panel, SP, VurguRozet, RENK, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const satirlar = [
    { bas: K(0, "total cholesterol"), degerBas: K(0, "7"), ad: "Total cholesterol", deger: "≈ −7", renk: RENK.koyuYesil },
    { bas: K(1, "Triglycerides"), degerBas: K(1, "11"), ad: "Triglycerides", deger: "≈ −11", renk: RENK.koyuYesil },
    { bas: K(2, "HDL"), degerBas: K(2, "did not"), ad: "HDL", deger: "NO CLEAR CHANGE", renk: RENK.gri },
  ];
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [50, 60, 1740])}>
        <Etiket t={t} bas={K(0, "LDL")} capa={[300, 560]} konum={[220, 210]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={1000} />
      <BaslikBlok t={t} bas={0.25} satirlar={[m.baslik!.satirlar.join(" ")]} x={1860} y={170} boyut={90} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "4") - 0.05} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1530} y={250} genislik={640} boyut={130} />
      <AbsoluteFill>
        {satirlar.map((r, i) => {
          const [sc, al] = pop(t, r.bas, 0.5);
          const [, ad] = pop(t, r.degerBas, 0.5);
          return (
            <div key={r.ad} style={{ position: "absolute", left: 1210, top: 540 + i * 118, width: 640, height: 96, opacity: al,
              transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px",
              boxSizing: "border-box", background: "#FCF8EC", border: `3px solid ${r.renk}`, borderRadius: 22 }}>
              <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{r.ad}</span>
              <span style={{ fontFamily: ANTON, fontSize: i === 2 ? 38 : 56, color: r.renk, opacity: ad }}>{r.deger}</span>
            </div>
          );
        })}
      </AbsoluteFill>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S22;

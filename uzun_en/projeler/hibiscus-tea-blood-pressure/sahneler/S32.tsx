// Sahne 32 — net fayda yok; kanıt kesinliği "çok düşük".
import React from "react";
import { BaslikBlok, Baslik, Etiket, Ikon, Kamera, Panel, RENK, SP, INTER, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const BASAMAK = ["HIGH", "MODERATE", "LOW", "VERY LOW"];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tC = K(1, "certainty"), tV = K(1, "very low");
  const a = eout(ilerle(t, tC, 0.5));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "roselle")} capa={[790, 500]} konum={[690, 250]} metin="ROSELLE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.5))} taraf="sol" genislik={720} opak={0.9} />
      <BaslikBlok t={t} bas={K(0, "no clear")} satirlar={["NO CLEAR", "BENEFIT"]} x={70} y={330} boyut={120} />
      <Ikon t={t} bas={K(1, "don't yet know")} ad="soru" x={120} y={680} boyut={100} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "don't yet know")} metin="STILL UNKNOWN" x={194} y={680} boyut={52} renk={RENK.lacivert} />
      <Panel a={a} genislik={640} opak={0.9} />
      <div style={{ position: "absolute", left: 1430, top: 260, width: 410, opacity: a, fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ fontSize: 30, letterSpacing: 6, color: RENK.altin, textAlign: "center", marginBottom: 22 }}>CERTAINTY</div>
        {BASAMAK.map((m, i) => {
          const secili = i === 3 && t >= tV;
          const [sc] = i === 3 ? pop(t, tV, 0.5) : [1];
          return (
            <div key={m} style={{ marginBottom: 16, padding: "18px 0", textAlign: "center", borderRadius: 18, fontSize: 34,
              border: `4px solid ${secili ? RENK.mercan : "rgba(27,42,65,0.25)"}`, background: secili ? RENK.mercan : "#FCF8EC",
              color: secili ? "#fff" : RENK.lacivert, transform: secili ? `scale(${0.9 + 0.1 * sc})` : undefined }}>{m}</div>
          );
        })}
      </div>
    </>
  );
};

export default S32;

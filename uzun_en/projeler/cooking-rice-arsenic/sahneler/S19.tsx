// Sahne 19 — bedeli: süzülen su besinleri de götürür (%50–70).
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const BESINLER = ["iron", "folate", "niacin", "thiamine"];

// Zamanlı hap: x,y = merkez
const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIng = K(3, "A team");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 30, 1810])}>
        <Parcaciklar t={t} bas={K(1, "carries off")} kaynak={[900, 600]} hedef={[960, 850]} adet={60} aralik={0.14} kavis={20} yayilma={240} boyut={7} tohum="s19a" />
        <Etiket t={t} bas={K(1, "arsenic")} bitis={tIng - 0.4} capa={[760, 800]} konum={[260, 900]} metin="ARSENIC" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "nutrients")} bitis={tIng - 0.4} capa={[1150, 820]} konum={[1660, 900]} metin="NUTRIENTS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "catch")} bitis={tIng - 0.4} satirlar={["THE", "CATCH"]} x={70} y={190} boyut={112} />
      {BESINLER.map((b, i) => (
        <div key={b} style={{ opacity: sol(t, tIng - 0.4) }}>
          <Cip t={t} bas={K(2, b)} metin={b.toUpperCase()} x={170 + (i % 2) * 235} y={505 + Math.floor(i / 2) * 82} renk={RENK.altin} />
        </div>
      ))}
      <VurguRozet t={t} bas={K(2, "50 to 70")} bitis={tIng - 0.4} vurgu="50–70%" not="can be lost · FDA" x={1690} y={200} renk={RENK.mercan} boyut={96} genislik={370} />
      <div style={{ opacity: sol(t, tIng - 0.4) }}>
        <Cip t={t} bas={K(2, "enriched")} metin="ENRICHED WHITE · PARBOILED" x={310} y={420} renk={RENK.lacivert} />
      </div>
      <BaslikBlok t={t} bas={tIng} satirlar={["A WAY", "AROUND IT?"]} x={70} y={200} boyut={104} />
      <Not t={t} bas={K(3, "England")} metin="A team in England went looking" x={74} y={400} boyut={32} genislik={500} />
    </>
  );
};

export default S19;

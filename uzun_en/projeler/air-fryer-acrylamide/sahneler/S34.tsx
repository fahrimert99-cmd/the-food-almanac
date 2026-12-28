// Sahne 34 — FDA tavsiyesi: bütün tabak önemli.
import React from "react";
import { INTER, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec1 = c[1].bas - 0.2, gec2 = c[2].bas - 0.2;
  const PISIRME = [["FRIED", "fried"], ["ROASTED", "roasted"], ["BAKED", "baked"]];
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        {/* ekrandaki bozuk rakamlar koyu yamayla kapatılır */}
        <div style={{ position: "absolute", left: 1055, top: 246, width: 80, height: 42, borderRadius: 8, background: "#1d2320" }} />
        <Etiket t={t} bas={K(1, "fruits")} bitis={gec2} capa={[310, 690]} konum={[240, 430]} metin="FRUITS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "vegetables")} bitis={gec2} capa={[620, 540]} konum={[660, 300]} metin="VEGETABLES" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "whole grains")} bitis={gec2} capa={[1420, 560]} konum={[1610, 340]} metin="WHOLE GRAINS" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "does not")} satirlar={["NO CALL", "TO STOP"]} x={70} y={190} boyut={100} bitis={gec1} />
      {PISIRME.map(([m, ifade], i) => {
        const a = eout(ilerle(t, K(0, ifade), 0.4)) * (1 - ilerle(t, gec1, 0.4));
        return a > 0 ? (
          <div key={m} style={{ position: "absolute", left: 70, top: 385 + i * 72, opacity: a, fontFamily: INTER, fontWeight: 800,
            fontSize: 34, color: RENK.lacivert, background: "#FCF8EC", border: `3px solid ${RENK.altin}`, borderRadius: 999,
            padding: "8px 30px" }}>{m}</div>
        ) : null;
      })}
      <Not t={t} bas={K(1, "overall healthy")} metin="an overall healthy eating pattern" x={70} y={150} genislik={520} boyut={40}
        agirlik={800} bitis={gec2} />
      <BaslikBlok t={t} bas={K(2, "whole plate")} satirlar={["THE WHOLE", "PLATE"]} x={70} y={200} boyut={104} />
      <Not t={t} bas={K(2, "matters more")} metin="matters more than any single compound or appliance" x={70} y={380} genislik={500} boyut={36} />
    </>
  );
};

export default S34;

// Sahne 38 — Penn State ekibi: prediyabetli yetişkinler; şematik aralık merdiveni.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, ANTON, INTER, eout, ilerle, kameraYolu, kelimeZamani, pop, Baslik } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPre = K(0, "prediabetes");
  const basamak = [
    { ad: "DIABETES", bas: K(0, "diabetes range"), renk: RENK.mercan, y: 290 },
    { ad: "PREDIABETES", bas: tPre, renk: RENK.altin, y: 440 },
    { ad: "NORMAL", bas: K(0, "above normal"), renk: RENK.yesil, y: 590 },
  ];
  return (
    <>
      <Kamera gorsel="tam/38" sinirla={false} pencere={kameraYolu(t, s.sure, [380, 75, 1600], [400, 100, 1540])}>
        <Etiket t={t} bas={K(1, "evening snack")} capa={[1235, 480]} konum={[1235, 790]} metin="EVENING SNACK" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Panel a={1} genislik={760} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "Penn State")} metin="PENN STATE" x={1600} y={180} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      {basamak.map((b) => {
        const [sc, al] = pop(t, b.bas, 0.5);
        const secili = b.ad === "PREDIABETES";
        return (
          <div key={b.ad} style={{ position: "absolute", left: secili ? 1350 : 1380, top: b.y, width: secili ? 500 : 440, height: 126,
            opacity: al, transform: `scale(${sc})`, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center",
            background: secili ? b.renk : "#FCF8EC", border: `5px solid ${b.renk}`, color: secili ? "#fff" : RENK.lacivert,
            fontFamily: ANTON, fontSize: secili ? 62 : 48, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", boxSizing: "border-box" }}>
            {b.ad}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1350, width: 500, top: 740, textAlign: "center", fontFamily: INTER, fontWeight: 800,
        fontSize: 22, letterSpacing: 4, color: RENK.gri, opacity: eout(ilerle(t, tPre, 0.5)) }}>BLOOD SUGAR · ILLUSTRATIVE</div>
    </>
  );
};

export default S38;

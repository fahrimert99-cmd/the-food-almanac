// Sahne 51 — 3. adım: etin yarısı yerine baklagil.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x, y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[2].bas - 0.1;
  const a = eout(ilerle(t, K(2, "halfway") - 0.1, 0.5));
  const bol = einout(ilerle(t, K(2, "replace half"), 1.0));
  const W = 760;
  const secenek = [
    { ifade: "beans", metin: "BEANS", x: 1290, y: 560 }, { ifade: "lentils", metin: "LENTILS", x: 1650, y: 560 },
    { ifade: "tofu", metin: "TOFU", x: 1290, y: 680 }, { ifade: "fish", metin: "FISH", x: 1650, y: 680 },
  ];
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [30, 45, 1780])}>
        <Etiket t={t} bas={K(2, "ground beef")} capa={[560, 415]} konum={[860, 160]} metin="GROUND BEEF" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "with beans")} capa={[300, 465]} konum={[180, 180]} metin="BEANS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Trade")} satirlar={s.meta.baslik!.satirlar} x={1470} y={230} boyut={108} hiza="orta" />
      {secenek.map((o) => (
        <ZHap key={o.metin} t={t} bas={K(1, o.ifade)} bitis={bitis} metin={o.metin} x={o.x} y={o.y} renk={RENK.yesil} />
      ))}
      {a > 0 && (
        <div style={{ position: "absolute", left: 1470 - W / 2, top: 560, width: W, opacity: a }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, textAlign: "center", marginBottom: 18 }}>
            THE CHILI MEAT
          </div>
          <div style={{ position: "relative", height: 130, borderRadius: 24, overflow: "hidden", background: "#8A4B33",
            border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: (W / 2) * bol, background: RENK.yesil }} />
            {[{ m: "BEEF", x: W / 4, o: 1 }, { m: "BEANS", x: (3 * W) / 4, o: bol }].map((e) => (
              <div key={e.m} style={{ position: "absolute", left: e.x, top: 20, transform: "translateX(-50%)", opacity: e.o,
                fontFamily: ANTON, fontSize: 68, color: "#fff" }}>{e.m}</div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default S51;

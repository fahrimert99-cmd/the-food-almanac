// Sahne 26 — 2024: iki yöntem berabere; market parboiled pirincinde bol su önde.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tMarket = K(1, "parboiled rice");
  const cubuklar = [
    { ad: "EXTRA WATER", deger: 50, metin: "≈50%", renk: RENK.koyuYesil, bas: K(1, "50"), y: 725 },
    { ad: "PARBOIL + ABSORB", deger: 39, metin: "39%", renk: RENK.altin, bas: K(1, "39"), y: 835 },
  ];
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "two tied")} bitis={tMarket} capa={[320, 440]} konum={[260, 780]} metin="EXTRA WATER" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "each")} bitis={tMarket} capa={[860, 440]} konum={[960, 700]} metin="PARBOIL + ABSORB" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "tied")} satirlar={b.satirlar} x={1160} y={130} boyut={112} />
      <VurguRozet t={t} bas={K(0, "54")} vurgu={b.vurgu!} not={b.not} x={1460} y={370} genislik={600} renk={RENK.koyuYesil} />
      <Not t={t} bas={tMarket} metin="STORE-BOUGHT PARBOILED RICE" x={1160} y={630} boyut={32} agirlik={800} />
      {cubuklar.map((c) => {
        const a = eout(ilerle(t, tMarket + 0.3, 0.5));
        const p = eout(ilerle(t, c.bas, 0.6));
        return (
          <div key={c.ad} style={{ position: "absolute", left: 1160, top: c.y - 40, width: 680, opacity: a }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{c.ad}</div>
            <div style={{ marginTop: 6, height: 44, width: 10 * c.deger * p, background: c.renk, borderRadius: 8 }} />
            <div style={{ position: "absolute", left: 10 * c.deger + 24, top: 24, opacity: p, fontFamily: ANTON, fontSize: 58, color: c.renk, whiteSpace: "nowrap" }}>{c.metin}</div>
          </div>
        );
      })}
    </>
  );
};

export default S26;

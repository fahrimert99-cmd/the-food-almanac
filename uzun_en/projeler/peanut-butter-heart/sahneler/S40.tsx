// Sahne 40 — federal kural: en az %90 yer fıstığı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, ilerle, eout, ANTON, INTER, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKural = K(0, "federal rule"), tAd = K(0, "peanut butter"), tOn = K(0, "no more than 10 percent");
  const tEk = K(0, "added seasonings"), tDok = K(1, "at least 90 percent"), tFis = K(1, "peanuts");
  const bolum = eout(ilerle(t, tDok, 0.9));
  const aBar = eout(ilerle(t, tOn, 0.5));
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={tFis} capa={[880, 910]} konum={[1210, 850]} metin="PEANUTS" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={tKural} metin="U.S. FEDERAL RULE" x={1420} y={150} hiza="orta" genislik={700} boyut={34} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={tAd} satirlar={b.satirlar} x={1420} y={260} boyut={112} hiza="orta" />
      {/* kavanoz oranı: en çok %10 ek, en az %90 fıstık */}
      <div style={{ position: "absolute", left: 1090, top: 380, width: 660, height: 76, opacity: aBar * sol(t, 1e9), display: "flex",
        borderRadius: 38, overflow: "hidden", border: `4px solid ${RENK.lacivert}`, background: "#FCF8EC", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <div style={{ width: `${90 * bolum}%`, background: RENK.altin, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
          whiteSpace: "nowrap", overflow: "hidden" }}>{bolum > 0.6 ? "PEANUTS" : ""}</div>
        <div style={{ marginLeft: "auto", width: "10%", background: RENK.mercan }} />
      </div>
      <Not t={t} bas={tEk} metin="Seasonings + stabilizers: 10% max" x={1750} y={472} hiza="sag" genislik={660} boyut={30} renk={RENK.mercan} agirlik={800} />
      <VurguRozet t={t} bas={tDok + 0.3} vurgu={b.vurgu!} not={b.not} x={1420} y={570} genislik={520} boyut={150} />
    </>
  );
};

export default S40;

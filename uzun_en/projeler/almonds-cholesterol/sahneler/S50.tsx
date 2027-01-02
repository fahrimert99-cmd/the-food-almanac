// Sahne 50 — çiğneme: İngiliz anketi, 65+ yaşta beşte bir.
import React from "react";
import { BaslikBlok, Hap, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const YIYECEK = [
  { ifade: "nuts", metin: "NUTS" },
  { ifade: "apples", metin: "APPLES" },
  { ifade: "raw carrots", metin: "RAW CARROTS" },
];

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAnket = K(1, "British survey"), tBes = K(1, "one in five"), tZor = K(1, "had trouble");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 52, 1740])} />
      <BaslikBlok t={t} bas={K(0, "Chewing")} satirlar={["CHEWING", "MATTERS"]} x={70} y={165} boyut={84} />
      <Not t={t} bas={tAnket} metin="British survey · age 65 and older" x={1500} y={130} hiza="orta" boyut={30} agirlik={800} genislik={560} />
      <VurguRozet t={t} bas={tBes} vurgu="1 IN 5" not="with natural teeth, living at home" x={1500} y={185} genislik={470} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 872, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
        <div style={{ opacity: pop(t, tZor, 0.5)[1], background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "12px 26px",
          fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>HAD TROUBLE EATING</div>
        {YIYECEK.map((y) => {
          const [sc, al] = pop(t, K(1, y.ifade), 0.5);
          return (
            <div key={y.metin} style={{ opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={y.metin} renk={RENK.mercan} boyut={32} />
            </div>
          );
        })}
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tAnket} />}
    </>
  );
};

export default S50;

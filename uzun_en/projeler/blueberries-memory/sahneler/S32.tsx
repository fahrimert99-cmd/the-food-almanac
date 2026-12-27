import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sayac, ANTON } from "../kutuphane";

// Sol alttaki imza benzeri karalama kapatılır
const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tSay = K(1, "16,010");
  const a = eout(ilerle(t, tSay, 0.4));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 20, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="imza32">
              <stop offset="0" stopColor="#d3c4af" />
              <stop offset="0.75" stopColor="#d3c4af" />
              <stop offset="1" stopColor="#d3c4af" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx={214} cy={886} rx={62} ry={34} fill="url(#imza32)" />
        </svg>
        <Etiket t={t} bas={K(0, "Nurses'")} bitis={K(1, "This") - 0.1} capa={[520, 250]} konum={[900, 130]} metin="NURSES' HEALTH STUDY" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={960} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <BaslikBlok t={t} bas={K(0, "eating habits")} satirlar={["EATING HABITS", "FOR DECADES"]} x={1500} y={340} boyut={96} hiza="orta" bitis={K(1, "This") - 0.1} />
      <Not t={t} bas={K(1, "Harvard-led")} metin="HARVARD-LED ANALYSIS" x={1500} y={170} hiza="orta" boyut={34} agirlik={800} renk={RENK.altin} genislik={700} />
      <div style={{ position: "absolute", left: 1500, top: 230, transform: "translateX(-50%)", opacity: a, fontFamily: ANTON,
        fontSize: 190, lineHeight: "230px", color: RENK.lacivert, whiteSpace: "nowrap" }}>
        {Number(sayac(t, tSay, 16010, 0.9)).toLocaleString("en-US")}
      </div>
      <BaslikBlok t={t} bas={K(1, "women")} satirlar={[b.satirlar[1]]} x={1500} y={520} boyut={100} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "aged")} metin={b.not!} x={1500} y={600} hiza="orta" boyut={44} agirlik={800} genislik={700} />
      <Not t={t} bas={K(1, "memory and thinking")} metin="Memory and thinking tests" x={1500} y={730} hiza="orta" boyut={36} agirlik={600} genislik={700} />
      <Not t={t} bas={K(1, "telephone")} metin="BY TELEPHONE" x={1500} y={790} hiza="orta" boyut={40} agirlik={800} renk={RENK.koyuYesil} genislik={700} />
    </>
  );
};

export default S32;

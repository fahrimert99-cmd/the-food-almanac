// Sahne 5: yetişkinlerin günlük C vitamini ihtiyacı; portakal, çilek ve biber çok daha fazlasını verir.
import React from "react";
import { Baslik, Etiket, INTER, ANTON, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(0, "women"), deger: K(0, "75"), ad: "WOMEN", mg: "75" },
    { bas: K(0, "men"), deger: K(0, "90"), ad: "MEN", mg: "90" },
  ];
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "lemon")} capa={[310, 660]} konum={[190, 380]} metin="LEMON: HELPS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "orange")} capa={[620, 270]} konum={[1020, 180]} metin="ORANGE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "strawberries")} capa={[660, 760]} konum={[960, 915]} metin="STRAWBERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "bell pepper")} capa={[1050, 640]} konum={[1140, 400]} metin="BELL PEPPER" renk={RENK.mercan} />
      </Kamera>
      <Panel a={1} genislik={660} />
      <Baslik t={t} bas={0.3} metin="DAILY NEED" x={1620} y={210} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "vitamin C")} metin="vitamin C for adults" x={1620} y={280} hiza="orta" genislik={520} boyut={32} />
      {satirlar.map((r, i) => {
        const [sc, al] = pop(t, r.bas, 0.5);
        const [sd, ad] = pop(t, r.deger, 0.5);
        return (
          <div key={r.ad} style={{ position: "absolute", left: 1390, top: 360 + i * 180, width: 460, height: 150, opacity: al,
            transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26,
            display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box" }}>
            <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.lacivert }}>{r.ad}</span>
            <span style={{ fontFamily: ANTON, fontSize: 92, color: RENK.altin, opacity: ad, transform: `scale(${sd})`, whiteSpace: "nowrap" }}>
              {r.mg}<span style={{ fontSize: 44 }}> mg</span>
            </span>
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "far more")} metin="FAR MORE" x={1620} y={800} boyut={104} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "far more") + 0.2} metin="than a squeeze of lemon" x={1620} y={865} hiza="orta" genislik={520} boyut={30} />
      <KaynakEtiketi t={t} bas={K(0, "75")} metin={s.meta.etiket!} />
    </>
  );
};

export default S05;

// Sahne 1 — açılış sorusu: 2 kap karpuz, 39 kişilik deneme, belirgin fark yok.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, Panel, BaslikBlok, VurguRozet, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

/** Yaylanarak beliren hap; x,y = merkez. */
const Pop: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string; boyut?: number }> = ({
  t, bas, metin, x, y, renk, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "two cups")} capa={[390, 360]} konum={[330, 200]} metin="2 CUPS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[850, 800]} konum={[610, 200]} metin="BLOOD PRESSURE" renk={RENK.yesil} />
      </Kamera>
      {/* sağdaki beyaz boşluk ve dikiş kâğıt paneliyle örtülür */}
      <Panel a={1} taraf="sag" genislik={1180} opak={1} />
      <BaslikBlok t={t} bas={K(0, "two cups")} satirlar={m.baslik!.satirlar} x={1840} y={230} boyut={124} hiza="sag" />
      <Pop t={t} bas={K(1, "four-week trial")} metin="4-WEEK TRIAL" x={1500} y={490} renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "39")} vurgu="39" not="adults with elevated readings" x={1500} y={540} genislik={520} boyut={130} />
      <Pop t={t} bas={K(1, "no clear difference")} metin="NO CLEAR DIFFERENCE" x={1500} y={850} renk={RENK.mercan} boyut={40} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "four-week trial")} />}
    </>
  );
};

export default S01;

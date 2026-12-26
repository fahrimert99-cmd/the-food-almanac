// Sahne 37 — AGA önerisi: kimler için, mide + kalın bağırsak incelemesi.
import React from "react";
import { Baslik, Hap, INTER, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; w: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, x, y, w, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: al, transform: `scale(${sc})`, textAlign: "center",
      padding: "14px 0", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 22, fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
  );
};

// merkezden konumlanan, zamanlı hap
const HapA: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; bitis?: number }> = ({ t, bas, x, y, metin, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={RENK.koyuYesil} />
    </div>
  );
};

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sol" genislik={1120} opak={0.93} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Kutu t={t} bas={K(0, "men")} x={70} y={160} w={220} metin="MEN" renk={RENK.lacivert} />
      <Kutu t={t} bas={K(0, "women")} x={320} y={160} w={520} metin="WOMEN AFTER MENOPAUSE" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "iron deficiency")} metin="with iron deficiency anemia" x={74} y={265} boyut={36} agirlik={800} renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "looking inside")} metin="LOOK INSIDE" x={70} y={410} boyut={104} renk={RENK.lacivert} />
      <Kutu t={t} bas={K(0, "stomach")} x={74} y={500} w={320} metin="STOMACH" renk={RENK.yesil} boyut={40} />
      <Kutu t={t} bas={K(0, "colon")} x={430} y={500} w={320} metin="COLON" renk={RENK.yesil} boyut={40} />
      <Not t={t} bas={K(0, "with a scope")} metin="with a scope" x={74} y={620} boyut={40} agirlik={800} />
      <HapA t={t} bas={K(0, "even without")} x={340} y={760} metin="EVEN WITHOUT SYMPTOMS" />
    </>
  );
};

export default S37;

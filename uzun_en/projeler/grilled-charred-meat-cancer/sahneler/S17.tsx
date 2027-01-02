// Sahne 17 — NCI görüşü: solda masa görseli, sağda boş kâğıtta başlık ve "bileşikler → kanser" bağı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, Not, RENK, SP, eout, ilerle, Hap, pop } from "../kutuphane";

const Yer: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={renk} boyut={30} />
    </div>
  ) : null;
};

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tLink = K(1, "definitive link"), tBil = K(1, "these compounds"), tKanser = K(1, "cancer"), tInsan = K(1, "in humans");
  const p = eout(ilerle(t, tBil, 0.9));
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "Population studies")} capa={[830, 770]} konum={[820, 930]} metin="COOKED MEAT" renk={RENK.altin} boyut={28} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "National")} />}
      <BaslikBlok t={t} bas={K(0, "view")} bitis={K(1, "not established") - 0.35} satirlar={["THE INSTITUTE'S", "VIEW"]} x={1505} y={380} boyut={92} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "not established") - 0.05} satirlar={m.baslik!.satirlar} x={1505} y={270} boyut={100} hiza="orta" />
      <Not t={t} bas={tInsan} metin={m.baslik!.not!} x={1505} y={455} hiza="orta" boyut={36} genislik={600} />
      <Yer t={t} bas={tBil} metin="HCAs + PAHs" x={1300} y={680} renk={RENK.lacivert} />
      <Yer t={t} bas={tKanser} metin="CANCER" x={1750} y={680} renk={RENK.mercan} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={1462} y1={680} x2={1462 + 175 * p} y2={680} stroke={RENK.lacivert} strokeWidth={5} strokeDasharray="14 12" />
      </svg>
      <Ikon t={t} bas={Math.max(tLink, tBil + 0.9)} ad="soru" x={1550} y={680} zemin={RENK.altin} boyut={84} />
      <div style={{ position: "absolute", left: 1505, top: 750, transform: "translateX(-50%)", opacity: eout(ilerle(t, tBil, 0.5)),
        fontFamily: INTER, fontWeight: 600, fontSize: 24, color: RENK.gri, whiteSpace: "nowrap" }}>from cooked meat</div>
    </>
  );
};

export default S17;

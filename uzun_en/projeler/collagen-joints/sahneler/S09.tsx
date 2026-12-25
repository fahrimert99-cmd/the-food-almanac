// Sahne 9 — yapı taşları yollarda gezer; "sol dizime git" denemez.
import React from "react";
import { ANTON, Etiket, Hap, INTER, Ikon, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const P = ({ t, bas, bitis = 1e9, x, y, metin }: { t: number; bas: number; bitis?: number; x: number; y: number; metin: string }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBlok = K(0, "building blocks"), tYer = K(0, "wherever protein"), tDiz = K(1, "left knee");
  const [sc, al] = pop(t, K(1, "can't instruct"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1780])}>
        {/* görseldeki küçük karalama örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="788,874 830,852 884,824 896,832 892,908 790,908" fill="#F7F8EA" />
        </svg>
        <Etiket t={t} bas={tBlok} bitis={K(1, "instruct")} capa={[985, 530]} konum={[1150, 870]} metin="BUILDING BLOCKS" renk={RENK.koyuYesil} />
        <Parcaciklar t={t} bas={tYer} kaynak={[955, 540]} hedef={[470, 500]} adet={16} kavis={-80} tohum="a" />
        <Parcaciklar t={t} bas={tYer + 0.15} kaynak={[955, 500]} hedef={[940, 365]} adet={16} kavis={-60} tohum="b" />
        <Parcaciklar t={t} bas={tYer + 0.3} kaynak={[1000, 520]} hedef={[1640, 640]} adet={16} kavis={-120} tohum="c" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <P t={t} bas={tYer} x={960} y={130} metin="WHERE PROTEIN IS NEEDED" />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1330, top: 890, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
          background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "10px 40px 14px", textAlign: "center",
          boxShadow: "0 10px 26px rgba(48,40,34,0.18)", whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.15, color: RENK.lacivert }}>LEFT KNEE?</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.mercan }}>you can't choose</div>
        </div>
      )}
      <Ikon t={t} bas={tDiz + 0.2} ad="carpi" x={1545} y={835} boyut={80} zemin={RENK.mercan} />
    </>
  );
};

export default S09;

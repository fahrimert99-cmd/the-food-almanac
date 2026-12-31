// Sahne 23 — neden işe yarayabilir: lif, omega-3, bitki bileşikleri (belirsiz); ya da başka yiyeceklerin yerini alır.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoru = K(1, "which one matters"), tDiger = K(2, "also possible"), tIt = K(2, "nudges"), tTabak = K(2, "off the plate");
  const bitis = tDiger - 0.2;
  const [sc, al] = pop(t, tDiger, 0.5);
  const p = einout(ilerle(t, tIt, tTabak - tIt + 0.6));
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "fiber")} bitis={bitis} capa={[840, 560]} konum={[300, 300]} metin="FIBER" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(1, "omega-3")} bitis={bitis} capa={[720, 800]} konum={[270, 600]} metin="PLANT OMEGA-3" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "plant compounds")} bitis={bitis} capa={[1110, 790]} konum={[1610, 420]} metin="PLANT COMPOUNDS" renk={RENK.koyuYesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={0.05} bitis={K(1, "fiber") - 0.2} metin="WHY WOULD" x={310} y={260} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={0.3} bitis={K(1, "fiber") - 0.2} metin="IT HELP?" x={310} y={370} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tSoru} bitis={bitis} ad="soru" x={900} y={330} boyut={150} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 1600, top: 180, transform: "translateX(-50%)", opacity: eout(ilerle(t, tSoru, 0.4)) * sol(t, bitis) }}>
        <Hap metin="NOT SETTLED" renk={RENK.mercan} boyut={34} />
      </div>
      {/* temsili tabak: chia yerleşirken diğer yiyecek kenardan çıkar */}
      {al > 0 && (
        <>
          <div style={{ position: "absolute", left: 1590, top: 130, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap" }}>
            <Hap metin="ANOTHER POSSIBILITY" renk={RENK.altin} boyut={30} />
          </div>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: al }}>
            <circle cx={1590} cy={350} r={135} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={5} />
            <circle cx={1590} cy={350} r={100} fill="none" stroke={RENK.lacivert} strokeOpacity={0.25} strokeWidth={3} />
            <g transform={`translate(${1625 + 185 * p} ${350 + 40 * p})`} opacity={1 - 0.45 * p}>
              <circle r={48} fill={RENK.mercan} />
            </g>
            {Array.from({ length: 16 }, (_, i) => {
              const q = eout(ilerle(t, tIt + i * 0.07, 0.4));
              const x = 1522 + (i % 4) * 24 + (Math.floor(i / 4) % 2) * 10, y = 312 + Math.floor(i / 4) * 24;
              return <circle key={i} cx={x} cy={y} r={10 * q} fill={RENK.lacivert} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 1590, top: 510, transform: "translateX(-50%)", opacity: eout(ilerle(t, tTabak - 0.6, 0.4)),
            whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert, textAlign: "center", background: "#FCF8EC", borderRadius: 12, padding: "4px 14px" }}>
            LESS HELPFUL FOODS, CROWDED OUT
          </div>
          <div style={{ position: "absolute", left: 1590, top: 556, transform: "translateX(-50%)", opacity: eout(ilerle(t, tTabak - 0.6, 0.4)),
            fontFamily: INTER, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: "#55555F", background: "#FCF8EC", borderRadius: 8, padding: "2px 10px" }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S23;

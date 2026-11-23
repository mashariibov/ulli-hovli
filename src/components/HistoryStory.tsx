const Orn = () => (
  <div className="flex items-center justify-center gap-3 text-primary" aria-hidden>
    <span className="h-px w-16 bg-primary/40" />
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" /><circle cx="12" cy="12" r="2" /></svg>
    <span className="h-px w-16 bg-primary/40" />
  </div>
);

const blocks: { title: string; body: string[] }[] = [
  { title: "Qal'aning tashkil topishi", body: [
    "Tarixiy ma’lumotlarga ko‘ra, turkmanlarning Solar urug‘iga mansub, taxminan 100 ta oiladan iborat jamoa suv tanqisligi va tinch-osoyishta hayot izlab G‘azavot kanali bo‘ylariga ko‘chib kelgan.",
    "Ularning oqsoqollari Xojamberdi va Shermamatboy Xiva xoni Abulg‘ozi Bahodirxondan Xiva yaqinida qal'a qurishga ruxsat so‘rashgan. Xon bunga rozi bo‘lgan. Kelishuvga ko‘ra, turkman erkaklari harbiy yurishlarda Xiva qo‘shiniga yordam berishi, oilalar esa hududni obod qilib, dehqonchilik va hunarmandchilik bilan shug‘ullanishi kerak bo‘lgan.",
    "Qal'a qurilishi 1680-yilda boshlanib, 1694-yilda yakunlangan. Natijada taxminan 100 ta turkman oilasi shu qal'ada istiqomat qila boshlagan.",
  ]},
  { title: "Qayta tiklanishi va yangi davri", body: [
    "Asrlar davomida yashash maskani bo‘lib xizmat qilgan qal'a 2000-yillar boshida so‘nggi oilalar ko‘chib ketganidan so‘ng qarovsiz qolgan.",
    "2017-yilda tarixiy qal'ani qayta tiklash va obodonlashtirish ishlari boshlandi. 2018-yil 24-aprel sanasida O‘zbekiston Respublikasi Prezidenti Shavkat Miromonovich Mirziyoyev va Turkmaniston Prezidenti Gurbanguli Malikguliyevich Berdimuhamedov Ulli Hovliga tashrif buyurishdi. Majmua muzey va madaniy maskan sifatida yangi faoliyatini boshladi hamda ikki xalq do‘stligining ramziga aylandi.",
  ]},
  { title: "Ulli Hovli bugun", body: [
    "Bugungi kunda Ulli Hovli — tarix, madaniyat va milliy an’analarni birlashtirgan noyob turistik majmua. Bu yerda sayyohlar turkman va o‘zbek xalqlarining madaniyati, milliy taomlari, gilamdo‘zlik va hunarmandchilik an’analari bilan tanishish, muzeyni tomosha qilish, kamondan o‘q uzishni o‘rganish, qadimgi turkman o‘tovlarini qurishda qatnashish va ichki hayoti bilan tanishish, an’anaviy non yopish master-klaslarida qatnashish, temirchilik, kulolchilik, ot va tuya sayri hamda turli milliy mashg‘ulotlarda qatnashish imkoniyatiga ega.",
  ]},
];

const dates = [["1680", "Qurilish boshlandi"], ["1694", "Qal'a yakunlandi"], ["2017", "Qayta tiklash"], ["2018", "Prezidentlar tashrifi"]];

export function HistoryStory() {
  return (
    <section className="mx-auto max-w-[920px] px-5 py-24">
      <div className="text-center">
        <Orn />
        <p className="ed-label mt-6 text-primary">XVII asr turkman qal'asi</p>
        <h2 className="ed-display mt-4 text-4xl leading-tight md:text-6xl">Ulli Hovli</h2>
        <p className="mt-4 font-display text-xl italic text-foreground/70">Tarix, madaniyat va do‘stlik maskani</p>
        <p className="mx-auto mt-8 max-w-[680px] text-lg leading-relaxed text-foreground/80">
          Ulli Hovli — Xorazm viloyati, Urganch tumani Turkmanlar mahallasida joylashgan, XVII asrga oid tarixiy turkman qal'asi. «Ulli Hovli» nomi «Katta hovli» ma’nosini anglatadi.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-primary/25 bg-primary/25 md:grid-cols-4">
        {dates.map(([y, l]) => (
          <div key={y} className="bg-background p-5 text-center">
            <p className="ed-display text-3xl text-primary">{y}</p>
            <p className="ed-label mt-2 text-foreground/60">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 space-y-14">
        {blocks.map((b, i) => (
          <article key={b.title} className="relative border-l-2 border-primary/30 pl-8">
            <span className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-primary bg-background text-[10px] font-semibold text-primary">{i + 1}</span>
            <h3 className="ed-display text-2xl md:text-3xl">{b.title}</h3>
            <div className="mt-4 space-y-4 leading-relaxed text-foreground/80">
              {b.body.map((t, j) => <p key={j}>{t}</p>)}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 text-center">
        <Orn />
        <p className="mx-auto mt-6 max-w-[640px] font-display text-2xl italic leading-snug md:text-3xl">
          Ulli Hovli — ikki xalqning umumiy tarixi, do‘stligi va boy madaniy merosini namoyon etuvchi maskan.
        </p>
        <p className="ed-label mt-6 text-primary">Come as a visitor, leave with a memory!</p>
      </div>
    </section>
  );
}

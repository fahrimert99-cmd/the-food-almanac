"""metin.py : dort Shorts'un anlatimi, ekran yazilari ve yayin bilgileri"""
M='Miller et al. · Med Sci Sports Exerc · 2010'
V={
'tavuk':dict(slug='washing-raw-chicken',kanca=['RAW CHICKEN:','RINSE OR SKIP?'],baslik_yt="Why Rinsing Raw Chicken Doesn't Make It Safer",P=[
 (["Rinsing raw chicken doesn't make it safer."],None,None),
 (["When engineers filmed the splash with high speed cameras, droplets flew off the meat, and bacteria grew on the plates around it."],dict(satirlar=['WATCH','THE SPLASH']),'Carmody et al. · Phys Fluids · 2022'),
 (["But here's the twist.","In a test kitchen study of 300 home cooks, about one in four got bacteria from the chicken onto their salad.","Even cooks who skipped the rinse."],dict(satirlar=['THE SALAD','GOT IT TOO'],vurgu='25%',not_='of cooks, salad contaminated'),'Shumaker et al. · J Food Prot · 2022'),
 (["Scientists suspect the hands.","They touch the meat, then the faucet, then the lettuce."],dict(satirlar=['BLAME','THE HANDS?']),None),
 (["So skip the rinse, but don't stop there.","Wash your hands for twenty seconds, and clean the board and the sink."],dict(satirlar=['WASH HANDS,','NOT CHICKEN']),None),
 (["Then cook the chicken to 165 degrees.","Heat is what makes it safe."],dict(satirlar=['HEAT DOES IT'],vurgu='165°F',not_='check with a thermometer'),'USDA · CDC')]),
'kreatin':dict(slug='creatine-after-60',kanca=['CREATINE,','NO MUSCLE?'],baslik_yt='Creatine After 60: It Needs One Thing to Work',P=[
 (["Two years of daily creatine, and no extra muscle."],None,None),
 (["That's from a trial of 200 women past menopause, with no exercise program."],dict(satirlar=['CREATINE','ALONE'],vurgu='200',not_='women, two years'),'Sales et al. · J Gerontol A · 2020'),
 (["Add strength training, and the picture changes.","Across 22 trials in older adults, creatine plus weights built about three pounds more lean tissue than weights alone."],dict(satirlar=['ADD','WEIGHTS'],vurgu='+3 LB',not_='more lean tissue'),'Chilibeck et al. · 22 trials · 2017'),
 (["Here's why.","Creatine helps your muscles rebuild energy during short, hard efforts, so you may manage a little more work each session."],dict(satirlar=['QUICK','ENERGY']),'Kreider et al. · JISSN · 2017'),
 (["The usual dose is three to five grams a day of plain creatine monohydrate."],dict(satirlar=['PLAIN IS FINE'],vurgu='3-5 G',not_='a day, monohydrate'),None),
 (["If you have kidney disease or take medicines, ask your doctor first."],dict(satirlar=['KIDNEYS?','ASK FIRST']),None),
 (["And lift.","Creatine helps the exercise, it doesn't replace it."],dict(satirlar=['HELPER,','NOT MAGIC']),None)]),
'paket':dict(slug='ultra-processed-foods',kanca=["WHY CAN'T YOU",'STOP EATING?'],baslik_yt='The Menu That Made People Eat 500 More Calories',P=[
 (["This menu made people eat 500 more calories a day."],None,None),
 (["In a hospital trial, 20 adults spent two weeks on each of two menus.","Same calories on offer, same sugar, fat and fiber."],dict(satirlar=['SAME CALORIES','ON OFFER']),'Hall et al. · Cell Metab · 2019'),
 (["On the ultra-processed one, they ate about 500 more calories every day, and gained about two pounds."],dict(satirlar=['ULTRA-','PROCESSED'],vurgu='+500',not_='calories a day'),'Hall et al. · Cell Metab · 2019'),
 (["On the other one, they lost about two."],dict(satirlar=['UNPROCESSED'],vurgu='-2 LB',not_='in two weeks'),'Hall et al. · Cell Metab · 2019'),
 (["One clue is speed.","Soft food goes down fast, maybe faster than your fullness signals can follow."],dict(satirlar=['TOO FAST','TO FEEL FULL?']),None),
 (["But the label is broad.","In a large study, sweet drinks were linked with more diabetes, whole grain bread and yogurt with less."],dict(satirlar=['NOT ALL','THE SAME']),'Chen et al. · Diabetes Care · 2023'),
 (["So don't fear every package.","Start with the drinks, and trade one soda for water."],dict(satirlar=['START WITH','THE DRINKS']),None)]),
'tursu':dict(slug='pickle-juice-leg-cramps',kanca=['LEG CRAMP','AT 3 A.M.?'],baslik_yt='Pickle Juice for Leg Cramps: The 85-Second Test',P=[
 (["Can pickle juice stop a leg cramp?"],None,None),
 (["In a 2010 lab study, foot cramps lasted about 134 seconds with water, but only about 85 with pickle juice."],dict(satirlar=['PICKLE JUICE','WAS FASTER'],vurgu='85 SEC',not_='vs 134 with water'),M),
 (["That's too fast for the salt to reach the muscle.","Researchers think the sharp taste triggers a nerve reflex that calms the cramp."],dict(satirlar=['A NERVE','REFLEX?']),M),
 (["But there's a catch.","Those were healthy young men, and the cramps were set off with electricity."],dict(satirlar=['LAB CRAMPS,','YOUNG MEN']),None),
 (["For the night cramps that wake older adults, we found no good trial.","And the juice is salty, so go easy if you have high blood pressure."],dict(satirlar=['NO TRIAL','FOUND YET']),None),
 (["What may help is free.","Stretch your calves and hamstrings before bed."],dict(satirlar=['STRETCH','BEFORE BED']),'Hallegraeff et al. · J Physiother · 2012'),
 (["And when a cramp strikes, straighten your leg and pull your toes toward your shin."],dict(satirlar=['TOES TOWARD','YOUR SHIN']),None)]),
}

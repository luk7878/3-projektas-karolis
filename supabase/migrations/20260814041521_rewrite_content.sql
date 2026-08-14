update public.projects set
  title_lt = 'Sport4All: sporto kelias klausos negalią turintiems jaunuoliams',
  summary_lt = 'Projektas padeda klausos negalią turintiems jaunuoliams atrasti savo sportinius gebėjimus ir drąsiai įsitraukti į bendruomenės gyvenimą.',
  description_lt = 'Sport4All kuria praktišką ir aiškų kelią nuo pirmojo jaunuolio gebėjimų įvertinimo iki jam tinkamos sporto veiklos. Projektas vienija jaunimą, trenerius, mokytojus ir jaunimo darbuotojus, kad įtraukus sportas taptų ne išimtimi, o įprasta kasdienybės dalimi.\n\nDidelė projekto dalis skirta žmonėms, kurie dirba su jaunimu. Jie stiprina įtraukios komunikacijos, saugaus sporto ir pagrindinės gestų kalbos įgūdžius. Sukurtos Sporto talentų kortelės, atviras metodinis rinkinys ir rekomendacijos padės šią patirtį pritaikyti ir kitose organizacijose.',
  goal_lt = 'Sukurti tvarų sporto kelio modelį, kuris padėtų klausos negalią turintiems jaunuoliams atpažinti savo stiprybes, pasirinkti tinkamą sporto veiklą ir tapti aktyvia bendruomenės dalimi.',
  audience_lt = 'Klausos negalią turintys jaunuoliai, jų šeimos, sporto treneriai, mokytojai, jaunimo darbuotojai ir organizacijos, siekiančios kurti įtraukesnes veiklas.',
  activities_lt = 'Jaunuolių sportinių gebėjimų vertinimas\nSporto talentų kortelių kūrimas ir išbandymas\nTrenerių bei jaunimo darbuotojų mokymai\nĮtraukios komunikacijos ir pagrindinės gestų kalbos praktika\nAtviro metodinio rinkinio rengimas',
  outcomes_lt = 'Aiškesnis kelias jaunam žmogui į pasirinktą sporto šaką\nGeriau pasirengę treneriai, mokytojai ir jaunimo darbuotojai\nPraktiškos Sporto talentų kortelės\nViešai prieinamas metodinis rinkinys\nRekomendacijos tvaresnei įtraukčiai vietos ir Europos lygmeniu',
  seo_title_lt = 'Sport4All – įtraukus sportas klausos negalią turinčiam jaunimui',
  seo_description_lt = 'Erasmus+ projektas, kuriantis sporto talentų atpažinimo ir įtraukaus dalyvavimo modelį klausos negalią turintiems jaunuoliams.'
where slug = 'sport4all';

insert into public.articles (slug, title_lt, title_en, excerpt_lt, excerpt_en, content_lt, content_en, image_url, seo_title_lt, seo_description_lt, status, published_at)
values
(
  'ka-vaikui-duoda-komandinis-sportas',
  'Ką vaikui duoda komandinis sportas?',
  'What does team sport give a child?',
  'Krepšinio aikštelėje vaikas mokosi daug daugiau nei varytis kamuolį ar taikliai mesti.',
  'On a basketball court, a child learns much more than dribbling and shooting.',
  '## Daugiau nei fizinis aktyvumas\n\nKomandinis sportas padeda vaikui pažinti save įvairiose situacijose: kai sekasi, kai reikia palaukti savo eilės, kai tenka pripažinti klaidą ar palaikyti komandos draugą. Šios patirtys natūraliai ugdo kantrybę, atsakomybę ir pasitikėjimą savimi.\n\n## Mokymasis būti komandos dalimi\n\nKrepšinyje kiekvienas žaidėjas turi vaidmenį. Vaikas supranta, kad rezultatas priklauso ne tik nuo jo, bet ir nuo gebėjimo klausytis, susitarti bei padėti kitam. Ilgainiui tai tampa vertingu įgūdžiu mokykloje, šeimoje ir kasdienėse situacijose.\n\n## Svarbus ne tik rezultatas\n\nMums svarbu, kad vaikas pastebėtų savo progresą: šiandien drąsiau paprašė kamuolio, tiksliau atliko pratimą ar nepasidavė po nesėkmės. Tokios mažos pergalės augina tvirtą žmogų ir ilgalaikį norą judėti.',
  '## More than physical activity\n\nTeam sport helps a child learn patience, responsibility and confidence through real shared experiences.\n\n## Learning to belong\n\nBasketball teaches children to listen, communicate and support others. Progress is measured not only by the score, but also by courage, effort and consistency.',
  'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1400&q=85',
  'Ką vaikui duoda komandinis sportas? | Mažieji talentai',
  'Kaip krepšinis ugdo vaikų pasitikėjimą, atsakomybę, bendravimą ir gebėjimą veikti komandoje.',
  'published', now()
),
(
  'kaip-pasirengti-pirmajai-krepsinio-stovyklai',
  'Kaip pasirengti pirmajai krepšinio stovyklai?',
  'How to prepare for a first basketball camp?',
  'Pirmoji stovykla gali kelti ir daug džiaugsmo, ir šiek tiek nerimo. Paprastas pasiruošimas padeda vaikui jaustis drąsiau.',
  'A first camp can bring excitement and a little anxiety. Simple preparation helps a child feel confident.',
  '## Pasikalbėkite apie lūkesčius\n\nPrieš stovyklą verta ramiai aptarti, kaip atrodys diena: treniruotės, poilsis, valgymas ir laikas su komanda. Vaikui lengviau, kai jis žino, ko tikėtis, tačiau palikite vietos ir maloniems netikėtumams.\n\n## Pasirūpinkite praktiškais dalykais\n\nPatogi sportinė apranga, dvi poros sportinių batelių, gertuvė, rankšluostis ir asmeninės higienos priemonės yra svarbiau už gausybę papildomų daiktų. Pažymėkite vaiko daiktus vardu ir kartu susidėkite krepšį — taip jis žinos, kur ką rasti.\n\n## Leiskite patirti savarankiškumą\n\nStovykla yra saugi proga mokytis pasirūpinti savimi, paprašyti pagalbos ir spręsti nedidelius iššūkius. Treneriai visada šalia, tačiau pasitikėjimas vaiku padeda jam greičiau įsilieti į grupę.\n\n## Priminkite svarbiausią tikslą\n\nVaikas neprivalo būti geriausias. Pakanka smalsiai dalyvauti, išbandyti naujus pratimus ir parsivežti gerų prisiminimų.',
  '## Talk about expectations\n\nExplain what a typical camp day may include and pack practical sports clothing together.\n\n## Encourage independence\n\nCamp is a safe opportunity to learn self-care, ask for help and enjoy new friendships. The goal is not to be the best, but to participate and grow.',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=85',
  'Kaip pasirengti pirmajai krepšinio stovyklai?',
  'Praktiniai patarimai tėvams ir vaikams prieš pirmąją sporto ar krepšinio stovyklą.',
  'published', now() - interval '1 day'
),
(
  'itraukus-sportas-prasideda-nuo-komunikacijos',
  'Įtraukus sportas prasideda nuo komunikacijos',
  'Inclusive sport begins with communication',
  'Kad sporto veikloje jaustųsi laukiamas kiekvienas jaunuolis, neužtenka vien atverti sporto salės duris.',
  'Opening the gym door is only the first step towards meaningful inclusion.',
  '## Įtrauktis yra kasdienė praktika\n\nĮtraukus sportas prasideda nuo aiškaus susitarimo: kaip pateikiame užduotis, kaip parodome pratimą ir kaip įsitikiname, kad kiekvienas dalyvis suprato. Kartais pakanka daugiau vaizdinės medžiagos, aiškesnių gestų ar papildomos akimirkos klausimui.\n\n## Trenerio vaidmuo\n\nTreneris kuria ne tik treniruotės planą, bet ir atmosferą. Jaunuolis drąsiau bando, kai žino, kad klaidos yra mokymosi dalis, o jo poreikiai bus išgirsti. Įtraukios komunikacijos įgūdžiai padeda treneriui pastebėti tyliau išsakomus signalus.\n\n## Ko siekia Sport4All\n\nSport4All projekte kuriame priemones, kurios padės klausos negalią turintiems jaunuoliams atrasti savo sportinius gebėjimus. Kartu stipriname trenerių, mokytojų ir jaunimo darbuotojų saugaus sporto, pagrindinės gestų kalbos ir įtraukios komunikacijos kompetencijas.\n\nTikroji įtrauktis atsiranda tada, kai jaunas žmogus ne tik dalyvauja, bet ir jaučiasi visaverte komandos dalimi.',
  '## Inclusion is a daily practice\n\nClear visual instructions, patience and a safe atmosphere help every young person take part with confidence.\n\n## The Sport4All approach\n\nSport4All develops practical tools and strengthens coaches, teachers and youth workers in inclusive communication, safe sport and basic sign language.',
  'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1400&q=85',
  'Įtraukus sportas prasideda nuo komunikacijos | Sport4All',
  'Kaip aiški komunikacija, saugi aplinka ir trenerių kompetencijos padeda kurti įtraukų sportą.',
  'published', now() - interval '2 days'
)
on conflict (slug) do update set
  title_lt = excluded.title_lt, title_en = excluded.title_en,
  excerpt_lt = excluded.excerpt_lt, excerpt_en = excluded.excerpt_en,
  content_lt = excluded.content_lt, content_en = excluded.content_en,
  image_url = excluded.image_url, seo_title_lt = excluded.seo_title_lt,
  seo_description_lt = excluded.seo_description_lt, status = excluded.status,
  published_at = excluded.published_at, updated_at = now();

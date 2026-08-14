insert into public.team_members (name, role_lt, role_en, bio_lt, bio_en, email, sort_order)
values
('Šarūnas Mickus', 'Įkūrėjas, vadovas ir krepšinio treneris', 'Founder, director and basketball coach',
 'Lietuvos sporto universitete įgijo krepšinio trenerio kvalifikaciją. Dirbo su Vilniaus krepšinio mokykla, Kauno „Aisčiais“, Kauno „Žalgirio“ akademija ir Panevėžio „Aukštaitija“. Organizuoja treniruotes, stovyklas, varžybas ir jaunųjų trenerių mokymus.',
 'A qualified basketball coach from the Lithuanian Sports University with experience at basketball schools and academies in Vilnius, Kaunas and Panevėžys. He leads training, camps, competitions and education for emerging coaches.',
 'Mickus.treneris@gmail.com', 1),
('Aurimas Mickus', 'Projektų vadovas', 'Project manager',
 'Grafikos dizaino, reklamos, pristatymų ir projektų administravimo specialistas. Dirba Lietuvos sporto universiteto vizualinio identiteto srityje, dėsto Kauno kolegijoje ir turi Erasmus+ projektų bei bendruomeninių renginių organizavimo patirties.',
 'A specialist in graphic design, advertising, presentations and project administration. He works with the visual identity of the Lithuanian Sports University, lectures at Kauno kolegija and brings Erasmus+ and community event experience.',
 'talentaimazieji@gmail.com', 2);

insert into public.projects (
  slug, title_lt, title_en, summary_lt, summary_en, description_lt, description_en,
  goal_lt, goal_en, audience_lt, audience_en, activities_lt, activities_en,
  outcomes_lt, outcomes_en, programme, project_year, project_code, partner_name,
  image_url, featured, status, published_at
) values (
  'sport4all',
  'Sporto kelio modelis klausos negalią turintiems jaunuoliams — Sport4All',
  'Sport Pathway Model for Hearing-Impaired Youth — Sport4All',
  'Lygios galimybės klausos negalią turintiems jaunuoliams atrasti savo sportinius talentus ir aktyviai dalyvauti bendruomenėje.',
  'Equal opportunities for hearing-impaired young people to discover their sporting talents and participate actively in community life.',
  'Projektas kuria aiškų ir įtraukų sporto kelio modelį: nuo struktūruoto gebėjimų atpažinimo iki tinkamiausios sporto veiklos. Kartu stiprinamos trenerių, mokytojų ir jaunimo darbuotojų įtraukios komunikacijos, saugaus sporto ir pagrindinės gestų kalbos kompetencijos.',
  'The project develops a clear and inclusive sporting pathway, from structured talent screening to suitable sport activities. It also strengthens coaches, teachers and youth workers in inclusive communication, safe sport practice and basic sign language.',
  'Sukurti tvarų modelį, kuris padėtų klausos negalią turintiems jaunuoliams atpažinti gebėjimus ir rasti savo vietą sporto bendruomenėje.',
  'To create a sustainable model that helps hearing-impaired young people identify their abilities and find their place in a sporting community.',
  'Klausos negalią turintys jaunuoliai, treneriai, mokytojai ir jaunimo darbuotojai.',
  'Hearing-impaired youth, coaches, teachers and youth workers.',
  'Struktūruotas sportinių gebėjimų vertinimas\nSporto talentų kortelių kūrimas\nĮtraukios komunikacijos ir saugaus sporto mokymai\nAtviro įrankių rinkinio rengimas',
  'Structured sporting ability screening\nDevelopment of Sport Talent Cards\nInclusive communication and safe sport training\nCreation of an Open Toolkit',
  'Sporto talentų kortelės\nAtviras praktinis įrankių rinkinys\nPolitikos rekomendacijos\nTvaresnė socialinė įtrauktis per sportą',
  'Sport Talent Cards\nOpen practical toolkit\nPolicy recommendations\nMore sustainable social inclusion through sport',
  'Erasmus+ KA210', '2025', '2025-2-LT02-KA210-YOU-000373532', 'MAZIEJI TALENTAI',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=85',
  true, 'published', now()
);

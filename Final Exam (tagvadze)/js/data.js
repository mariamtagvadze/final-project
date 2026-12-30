/* სტრუქტურირებული მონაცემები — განცალკევებულია ვიზუალიზაციის ლოგიკისგან */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.DATA = {
    chapters: {
      prologue: { label: 'პროლოგი · მაისი', color: '#7ea3c1' },
      night1:   { label: 'პირველი ღამე',    color: '#9ec5e3' },
      night2:   { label: 'მეორე ღამე',      color: '#cbb8df' },
      night3:   { label: 'მესამე ღამე',     color: '#879fb8' },
      night4:   { label: 'მეოთხე ღამე',     color: '#f0cf9c' },
      morning:  { label: 'დილა',            color: '#e6eff5' }
    },

    locations: [
      {
        id: 'loc-sennaya',
        name: '„ყვითლად შეღებილი“ სახლი და სენნაიას უბანი',
        coords: [59.9272, 30.3183],
        eventId: 'ev-01',
        galleryIndex: 3,
        desc: 'უბანი, სადაც მეოცნებე რვა წელია ცხოვრობს და საყვარელ ვარდისფერ სახლს კანარისფრად შეღებილს ნახულობს.'
      },
      {
        id: 'loc-canal',
        name: 'ეკატერინინსკის (გრიბოედოვის) არხის სანაპირო',
        coords: [59.9301, 30.3146],
        eventId: 'ev-02',
        galleryIndex: 1,
        desc: 'პირველი ღამის შეხვედრის ადგილი: მოაჯირთან ატირებული ნასტენკა ყვითელ შალში.'
      },
      {
        id: 'loc-kokushkin',
        name: 'კოკუშკინის ხიდი',
        coords: [59.9278, 30.3119],
        eventId: 'ev-03',
        galleryIndex: 2,
        desc: 'დოსტოევსკის პეტერბურგის საკვანძო ხიდი, სადაც მეოცნებე ნასტენკას აცილებს და მარტოობის აღთქმას დებს.'
      },
      {
        id: 'loc-bank',
        name: 'ბანკის ხიდი (Bank Bridge)',
        coords: [59.9322, 30.3143],
        eventId: 'ev-04',
        galleryIndex: 4,
        desc: 'ოქროსფრთიანი გრიფონების ხიდი — მეორე ღამის ხეტიალი და „მეოცნებეს ისტორიის“ აღსარება.'
      },
      {
        id: 'loc-grandma',
        name: 'ნასტენკას ბებიის სახლი არხთან',
        coords: [59.9293, 30.3112],
        eventId: 'ev-05',
        galleryIndex: 5,
        desc: 'მშვიდი ხის კუთხე, სადაც 17 წლის ნასტენკა წლების განმავლობაში ბებიას კაბაზე ქინძისთავით იყო მიმაგრებული.'
      },
      {
        id: 'loc-theater',
        name: 'მარიინსკის / დიდი თეატრის მოედანი',
        coords: [59.9256, 30.2961],
        eventId: 'ev-06',
        galleryIndex: 6,
        desc: 'საღამო, როცა ნასტენკა მდგმურთან ერთად როსინის „სევილიელ დალაქს“ უსმენდა.'
      },
      {
        id: 'loc-postamt',
        name: 'მთავარი ფოსტამტი (Postamt)',
        coords: [59.9308, 30.2981],
        eventId: 'ev-08',
        galleryIndex: 7,
        desc: 'მესამე ღამეს მეოცნებე სველ ქვაფენილზე მირბის ნასტენკას წერილის გასაგზავნად.'
      },
      {
        id: 'loc-moika',
        name: 'მოიკის სანაპირო და ახალი საადმირალო',
        coords: [59.9299, 30.2836],
        eventId: 'ev-09',
        galleryIndex: 7,
        desc: 'ქარიანი და წვიმიანი საღამო, როდესაც მდგმური კვლავ არ ჩნდება და შიში იზრდება.'
      },
      {
        id: 'loc-trinity',
        name: 'სამების ხიდი და ნევის პანორამა',
        coords: [59.9488, 30.3274],
        eventId: 'ev-11',
        galleryIndex: 0,
        desc: 'ფართო, ფერმკრთალი ცა — კულმინაცია, როდესაც ნასტენკა ბრუნდება მდგმურთან და ჰორიზონტზე იკარგება.'
      },
      {
        id: 'loc-dreamer-room',
        name: 'მეოცნებეს ოთახი (ვლადიმირის უბანი)',
        coords: [59.9273, 30.3510],
        eventId: 'ev-12',
        galleryIndex: 9,
        desc: 'დილის წვიმა ფანჯრის მინაზე, მოხუცი მატრიონა და ნასტენკას გამოსამშვიდობებელი წერილი.'
      }
    ],

    gallery: [
      {
        title: 'ნასტენკა მიდის (1970)',
        artist: 'ილია გლაზუნოვი · ქაღალდი, პასტელი',
        url: 'https://fedordostoevsky.ru/img/glz_nights_08.jpg',
        sourceUrl: 'https://fedordostoevsky.ru/works/illus/nights/',
        desc: 'მთავარი ვიზუალური განწყობა: მეოცნებე მარტო დგას მოაჯირთან, ხოლო ღია ცისფერ ჰორიზონტზე ნასტენკა და მდგმური შორდებიან.',
        eventId: 'ev-11',
        locationId: 'loc-trinity'
      },
      {
        title: 'გრიბოედოვის არხი — შეხვედრის სანაპირო',
        artist: 'Wikimedia Commons · Public Domain',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Petersburg_Griboedov_Canal.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saint_Petersburg_Griboedov_Canal.jpg',
        desc: 'რეალური ხედი იმ არხისა, სადაც მეოცნებე პირველ ღამეს უცნობ ქალიშვილს ხვდება.',
        eventId: 'ev-02',
        locationId: 'loc-canal'
      },
      {
        title: 'საღამოს პეიზაჟი (1915)',
        artist: 'მსტისლავ დობუჟინსკი · აკვარელი/გრაფიკა',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dobuzhinsky_evening-landscape-1915.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Mstislav_Dobuzhinsky',
        desc: 'ჩრდილოეთის ბინდის სილბო და სევდიანი ჰორიზონტი, რომელიც სრულად ეხმიანება პირველი ღამის საუბარს.',
        eventId: 'ev-03',
        locationId: 'loc-kokushkin'
      },
      {
        title: 'პატარა სახლი პეტერბურგში (1905)',
        artist: 'მსტისლავ დობუჟინსკი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dobuzhinsky_a-small-house-in-st-petersburg-1905.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Mstislav_Dobuzhinsky',
        desc: 'სახლები, რომლებსაც მეოცნებე ცოცხალ ადამიანებად მიიჩნევს და ფერის შეცვლაზე გული სტკივა.',
        eventId: 'ev-01',
        locationId: 'loc-sennaya'
      },
      {
        title: 'ბანკის ხიდი (Bank Bridge)',
        artist: 'Wikimedia Commons · პეტერბურგის არქივი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bank_Bridge.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Griboedov_Canal_Embankment',
        desc: 'სანაპირო და მოაჯირი — მეორე ღამის აღსარება ქალღმერთ ფანტაზიასა და „კუთხეებზე“.',
        eventId: 'ev-04',
        locationId: 'loc-bank'
      },
      {
        title: 'პეტერბურგის კუთხე. ეზო (1904)',
        artist: 'მსტისლავ დობუჟინსკი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D0%94%D0%BE%D0%B1%D1%83%D0%B6%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D0%A3%D0%B3%D0%BE%D0%BB%D0%BE%D0%BA_%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%D0%B0._%D0%94%D0%B2%D0%BE%D1%80._1904.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Mstislav_Dobuzhinsky',
        desc: 'ჩუმი, იზოლირებული პეტერბურგული ეზო — ნასტენკასა და მისი უსინათლო ბებიის სამყარო.',
        eventId: 'ev-05',
        locationId: 'loc-grandma'
      },
      {
        title: 'ფონტანკა. პეტრე დიდის საზაფხულო სასახლე',
        artist: 'მსტისლავ დობუჟინსკი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fontanka_River._Summer_Palace_of_Peter_the_Great_by_Mstislav_Dobuzhinsky.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Mstislav_Dobuzhinsky',
        desc: 'პოეტური პეტერბურგი ოპერის, წიგნებისა და ახალგაზრდული იმედების ფონზე.',
        eventId: 'ev-06',
        locationId: 'loc-theater'
      },
      {
        title: 'მოიკის მდინარე ახალ საადმირალოსთან',
        artist: 'მსტისლავ დობუჟინსკი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Moyka_River_at_the_New_Admiralty_by_Mstislav_Dobuzhinsky.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Mstislav_Dobuzhinsky',
        desc: 'მესამე ღამის ნესტიანი სივრცე, წვიმაში მოლოდინი და წერილის გაგზავნის შფოთვა.',
        eventId: 'ev-08',
        locationId: 'loc-postamt'
      },
      {
        title: 'სამების ხიდი (1903)',
        artist: 'მსტისლავ დობუჟინსკი',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/M_Dobuzhinsky_Trinity_Bridge.jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:M_Dobuzhinsky_Trinity_Bridge.jpg',
        desc: 'დიდი ცა და მშვიდი წყალი, სადაც მეოთხე ღამეს ერთწამიანი ბედნიერება და გაშორება თანხვდება.',
        eventId: 'ev-10',
        locationId: 'loc-trinity'
      },
      {
        title: '„თეთრი ღამეები“ — 1865 წლის გამოცემა და დილის ნევა',
        artist: 'ფ. სტელოვსკის გამოცემა (1865) · Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dostoyevski_-_White_Nights_(1865).jpg',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dostoyevski_-_White_Nights_(1865).jpg',
        desc: 'დოსტოევსკის ნაწარმოების 1865 წლის ისტორიული გამოცემის გარეკანი — მოგონებების დასასრული.',
        eventId: 'ev-12',
        locationId: 'loc-dreamer-room'
      }
    ],

    events: [
      { id: 'ev-01', group: 'prologue', className: 'wn-prologue', start: '1848-05-24T20:00:00', timeLabel: '20:00', title: 'მარტოსული პეტერბურგი და ყვითელი სახლი', excerpt: 'მაისში მთელი ქალაქი აგარაკზე გაიკრიფა; მეოცნებე მხოლოდ სახლებს ესაუბრება და საყვარელ ვარდისფერ კედელს შეღებილს ხედავს.', locationId: 'loc-sennaya', galleryIndex: 3 },
      { id: 'ev-02', group: 'night1', className: 'wn-night1', start: '1848-05-24T23:10:00', timeLabel: '23:10', title: 'პირველი ღამე: შეხვედრა არხთან', excerpt: 'იდაყვებით მოაჯირს დაყრდნობილი, ყვითელშალიანი ქალიშვილი ჩუმად ტირის. მეოცნებე მას ფრაკიანი კაცისგან იხსნის.', locationId: 'loc-canal', galleryIndex: 1 },
      { id: 'ev-03', group: 'night1', className: 'wn-night1', start: '1848-05-25T00:15:00', timeLabel: '00:15', title: 'პირობა: „არ შემიყვაროთ!“', excerpt: 'საუბარში აღმოჩნდება, რომ ორივე მარტოსულია. ნასტენკა ხვალაც შეხვედრაზე თანხმდება, ოღონდ ერთი პირობით.', locationId: 'loc-kokushkin', galleryIndex: 2 },
      { id: 'ev-04', group: 'night2', className: 'wn-night2', start: '1848-05-25T22:10:00', timeLabel: '22:10', title: 'მეორე ღამე: მეოცნებეს აღსარება', excerpt: '„ქალღმერთი ფანტაზია“ ოქროს ქსელს ქსოვს. 26 წლის გმირი საკუთარ უმოქმედო, მაგრამ ცხელ გულს უხსნის უცნობს.', locationId: 'loc-bank', galleryIndex: 4 },
      { id: 'ev-05', group: 'night2', className: 'wn-night2', start: '1848-05-25T23:20:00', timeLabel: '23:20', title: 'ნასტენკას ისტორია და ქინძისთავი', excerpt: 'უსინათლო ბებიასთან მიმაგრებული გოგონას ბავშვობა და მშვიდი, კეთილი მდგმურის გამოჩენა ზედა სართულზე.', locationId: 'loc-grandma', galleryIndex: 5 },
      { id: 'ev-06', group: 'night2', className: 'wn-night2', start: '1848-05-26T00:10:00', timeLabel: '00:10', title: 'როსინის ოპერა და ერთწლიანი ფიცი', excerpt: '„სევილიელი დალაქის“ მელოდია, უოლტერ სკოტის წიგნები და გამგზავრებამდე ნათქვამი პირობა მოსკოვიდან დაბრუნებისა.', locationId: 'loc-theater', galleryIndex: 6 },
      { id: 'ev-07', group: 'night2', className: 'wn-night2', start: '1848-05-26T01:00:00', timeLabel: '01:00', title: 'სიყვარულის ჩუმი დაბადება', excerpt: 'ნასტენკა სთხოვს მეოცნებეს, წერილი გადასცეს მდგმურს. გმირი თავს იკავებს და მისი „ძმა“ ხდება.', locationId: 'loc-canal', galleryIndex: 1 },
      { id: 'ev-08', group: 'night3', className: 'wn-night3', start: '1848-05-26T22:00:00', timeLabel: '22:00', title: 'მესამე ღამე: წერილის გაგზავნა', excerpt: 'წვიმიან პეტერბურგში მეოცნებე ასრულებს დანაპირებს. მოლოდინის საათები მძიმდება.', locationId: 'loc-postamt', galleryIndex: 7 },
      { id: 'ev-09', group: 'night3', className: 'wn-night3', start: '1848-05-26T23:45:00', timeLabel: '23:45', title: 'ყვითელი ღრუბელი მთვარის წინ', excerpt: 'ნასტენკა გრძნობს, რომ მეოცნებეს უყვარს იგი. ორივე ცდილობს იმედის შენარჩუნებას, მაგრამ მდგმური არ ჩანს.', locationId: 'loc-moika', galleryIndex: 7 },
      { id: 'ev-10', group: 'night4', className: 'wn-night4', start: '1848-05-27T22:30:00', timeLabel: '22:30', title: 'მეოთხე ღამე: „მე თქვენი ვარ!“', excerpt: 'სასოწარკვეთილი ნასტენკა აღიარებს, რომ შეცდა. მეოცნებესათვის დგება უსაზღვრო ნეტარების ერთადერთი წუთი.', locationId: 'loc-trinity', galleryIndex: 8 },
      { id: 'ev-11', group: 'night4', className: 'wn-night4', start: '1848-05-28T00:05:00', timeLabel: '00:05', title: 'ჩრდილი სანაპიროზე და განშორება', excerpt: 'უცებ ისმის ხმა: „ნასტენკა!“ — წამიერი კოცნა, და ისინი ერთად მიდიან ღია ცისფერ ჰორიზონტზე. მეოცნებე მარტო რჩება.', locationId: 'loc-trinity', galleryIndex: 0 },
      { id: 'ev-12', group: 'morning', className: 'wn-morning', start: '1848-05-28T08:30:00', timeLabel: '08:30', title: 'დილა: წვიმა, მატრიონა და წერილი', excerpt: 'ფანჯარასთან წვიმა, ბოდიშის ცრემლიანი წერილი და საბოლოო კურთხევა: „მთელი წუთი ნეტარებისა — განა ცოტაა?“', locationId: 'loc-dreamer-room', galleryIndex: 9 }
    ],

    emotions: [
      { step: 1,  label: 'პროლოგი',         eventId: 'ev-01', dreamerHope: 18, loneliness: 86, nastenkaFaith: 70, dreamVsReality: -85, note: 'ქალაქი დაიცალა; ოცნებებში ჩაძირული სიმშვიდე' },
      { step: 2,  label: 'ყვითელი სახლი',   eventId: 'ev-01', dreamerHope: 12, loneliness: 90, nastenkaFaith: 72, dreamVsReality: -72, note: 'პირველი პატარა ტკივილი რეალობის გამო' },
      { step: 3,  label: 'ტირილი არხთან',   eventId: 'ev-02', dreamerHope: 32, loneliness: 70, nastenkaFaith: 65, dreamVsReality: -35, note: 'პირველი ნამდვილი ცოცხალი შეხვედრა 8 წელიწადში' },
      { step: 4,  label: 'გაცილება',        eventId: 'ev-02', dreamerHope: 52, loneliness: 48, nastenkaFaith: 68, dreamVsReality: -12, note: 'გული სწრაფად ძგერს; სინათლის ნაპერწკალი' },
      { step: 5,  label: 'პირველი პირობა',  eventId: 'ev-03', dreamerHope: 60, loneliness: 42, nastenkaFaith: 78, dreamVsReality: 10,  note: '„არ შემიყვაროთ!“ — მსუბუქი ღიმილი და შფოთვა' },
      { step: 6,  label: 'ღამე II: ოცნება', eventId: 'ev-04', dreamerHope: 45, loneliness: 74, nastenkaFaith: 80, dreamVsReality: -92, note: 'მეოცნებე საკუთარ შიშსა და ფანტაზიას აღწერს' },
      { step: 7,  label: 'ქინძისთავი',      eventId: 'ev-05', dreamerHope: 50, loneliness: 60, nastenkaFaith: 62, dreamVsReality: -18, note: 'ნასტენკას გულწრფელი მარტოობის გაგება' },
      { step: 8,  label: 'ოპერის მოგონება', eventId: 'ev-06', dreamerHope: 46, loneliness: 64, nastenkaFaith: 92, dreamVsReality: -48, note: '„სევილიელი დალაქი“ — სხვა კაცის ხსოვნა' },
      { step: 9,  label: 'წერილის თხოვნა',  eventId: 'ev-07', dreamerHope: 38, loneliness: 72, nastenkaFaith: 88, dreamVsReality: 22,  note: 'უხმაურო ტკივილი: მე მხოლოდ მისი ძმა ვარ' },
      { step: 10, label: 'ღამე III: ფოსტა', eventId: 'ev-08', dreamerHope: 30, loneliness: 78, nastenkaFaith: 75, dreamVsReality: 35,  note: 'წვიმაში სირბილი — თავგანწირვა იმედის გარეშე' },
      { step: 11, label: 'მოლოდინი 23:00',  eventId: 'ev-08', dreamerHope: 44, loneliness: 68, nastenkaFaith: 55, dreamVsReality: 18,  note: 'სიჩუმე ნელ-ნელა ეჭვს აძლიერებს' },
      { step: 12, label: 'ყვითელი ღრუბელი', eventId: 'ev-09', dreamerHope: 58, loneliness: 62, nastenkaFaith: 40, dreamVsReality: -24, note: 'მთვარის წინ მიმავალი ღრუბელი — წინათგრძნობა' },
      { step: 13, label: 'ღამე IV: 22:30',  eventId: 'ev-10', dreamerHope: 48, loneliness: 66, nastenkaFaith: 22, dreamVsReality: 40,  note: 'ნასტენკა სასოწარკვეთილი ტირის' },
      { step: 14, label: '„მე თქვენი ვარ!“', eventId: 'ev-10', dreamerHope: 96, loneliness: 10, nastenkaFaith: 16, dreamVsReality: 82,  note: 'პიკი — ცხოვრებაში პირველი ნეტარი სასწაული!' },
      { step: 15, label: 'მომავლის გეგმა',  eventId: 'ev-10', dreamerHope: 100, loneliness: 6, nastenkaFaith: 14, dreamVsReality: -55, note: 'ერთად ცხოვრების ტკბილი, ფაქიზი ილუზია' },
      { step: 16, label: 'ხმა ჩრდილიდან',   eventId: 'ev-11', dreamerHope: 14, loneliness: 92, nastenkaFaith: 98, dreamVsReality: 95,  note: '„ნასტენკა!“ — რეალობა წამში ანგრევს ზღაპარს' },
      { step: 17, label: 'დილა და წერილი',  eventId: 'ev-12', dreamerHope: 22, loneliness: 95, nastenkaFaith: 100, dreamVsReality: 88, note: 'წვიმა მინაზე, მატრიონა და ბოდიშის სიტყვები' },
      { step: 18, label: 'ნეტარი წუთი',     eventId: 'ev-12', dreamerHope: 68, loneliness: 70, nastenkaFaith: 100, dreamVsReality: 15, note: 'სევდიანი სინათლე — მადლიერება წამისთვის' }
    ]
  };
})(window);
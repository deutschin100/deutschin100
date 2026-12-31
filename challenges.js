/*
  DEUTSCH IN 100 – DAILY CHALLENGES
  =================================
  One block per reel. The order doesn't matter – the app sorts by date.
  A challenge unlocks on its date at 16:30 German time (same moment worldwide), so you can prepare days ahead.
  Different time for one challenge? Add  time: "18:00",  next to date.

  cover: the reel's title frame, saved in assets/covers/ (portrait 9:16, ~430 px wide is plenty)
  reel:  Instagram → reel → Share → Copy link

  Question types:
    "choose" – pick the right answer   → options: [...], answer: "exact text of the right option"
    "gap"    – fill the blank (___)    → sentence: "... ___ ...", options: [...], answer: "..."
    "build"  – tap word tiles in order → answer: "Full sentence.", extra: ["wrong", "words"]
               (tiles = the answer split at spaces + the extra words)
  "tip" is optional – shown as a QUICK TIP after answering.

  TEMPLATE (copy, paste, change):

  {
    id: "2026-11-27",
    date: "2026-11-27",
    title: "Title from the reel",
    subtitle: "10 ways to …",
    cover: "assets/covers/2026-11-27.jpg",
    reel: "https://www.instagram.com/reel/XXXXXXXX/",
    questions: [
      { type: "choose", prompt: "...", options: ["A", "B", "C", "D"], answer: "A", tip: "..." },
      { type: "choose", prompt: "...", options: ["A", "B", "C", "D"], answer: "A" },
      { type: "gap", prompt: "Fill the gap", sentence: "___ geht's?", options: ["Wie", "Was", "Wo"], answer: "Wie" },
      { type: "choose", prompt: "...", options: ["A", "B", "C", "D"], answer: "A" },
      { type: "build", prompt: "Build: “...”", answer: "Full German sentence!", extra: ["wort", "Wort"] }
    ]
  },
*/

window.CHALLENGES = [
    // ===== 1–3 Jan 2027 (paste directly under: window.CHALLENGES = [ ) =====
  {
    id: "2027-01-03",
    date: "2027-01-03",
    title: "🍅 Wörtlich #3 – Daumen drücken",
    subtitle: "Germans press their thumbs",
    cover: "assets/covers/2027-01-03.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Daumen drücken“ literally means…",
        options: ["to press thumbs", "to cross fingers", "to give a thumbs-up"], answer: "to press thumbs" },
      { type: "choose", prompt: "…and what does it really mean?",
        options: ["fingers crossed / good luck", "well done", "to hitchhike"], answer: "fingers crossed / good luck" },
      { type: "choose", prompt: "Your friend has a job interview tomorrow. You say:",
        options: ["„Ich drücke dir die Daumen!“", "„Ich drücke dir die Finger!“", "„Ich kreuze die Daumen!“"], answer: "„Ich drücke dir die Daumen!“",
        tip: "Germans make a fist with the thumb inside – and „drücken“ (press) it." },
      { type: "gap", prompt: "Complete the sentence:",
        sentence: "Ich drücke ___ die Daumen!", options: ["dir", "du", "dich"], answer: "dir",
        tip: "dir = for you · formal: Ich drücke Ihnen die Daumen!" },
      { type: "build", prompt: "Build: „Tomorrow I have an exam.“",
        answer: "Morgen habe ich eine Prüfung.", extra: ["hast", "einen"] }
    ]
  },
  {
    id: "2027-01-02",
    date: "2027-01-02",
    title: "🤔 Was heißt das?! #3 – Schildkröte",
    subtitle: "Schild + Kröte = ?",
    cover: "assets/covers/2027-01-02.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Kröte“ means…",
        options: ["toad", "turtle", "knight"], answer: "toad" },
      { type: "choose", prompt: "„Schild“ means…",
        options: ["shield", "shell", "frog"], answer: "shield",
        tip: "Schild can also mean sign – like a road sign (Straßenschild)." },
      { type: "choose", prompt: "So what is a „Schildkröte“?",
        options: ["a turtle", "a knight's pet frog", "a road sign"], answer: "a turtle" },
      { type: "gap", prompt: "Complete the sentence:",
        sentence: "Ich bin langsam wie ___ Schildkröte.", options: ["eine", "ein", "einen"], answer: "eine",
        tip: "die Schildkröte → eine Schildkröte" },
      { type: "build", prompt: "Build: „I'm slow as a turtle.“",
        answer: "Ich bin langsam wie eine Schildkröte.", extra: ["ein", "sind"] }
    ]
  },
  {
    id: "2027-01-01",
    date: "2027-01-01",
    title: "🎯 „Vorsätze“ for 2027",
    subtitle: "8 resolutions you can say in German",
    cover: "assets/covers/2027-01-01.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Ich nehme mir vor, früher aufzustehen.“ means…",
        options: ["I'm planning to get up earlier.", "I'm taking time to sleep longer.", "I got up earlier today."], answer: "I'm planning to get up earlier." },
      { type: "choose", prompt: "Which one means „I'd like to save more money“?",
        options: ["„Ich möchte mehr Geld sparen.“", "„Ich möchte mehr Geld ausgeben.“", "„Ich habe mehr Geld gespart.“"], answer: "„Ich möchte mehr Geld sparen.“" },
      { type: "choose", prompt: "Is „Ich will …“ okay for your New Year's resolutions?",
        options: ["Yes – for plans it's totally normal", "No – it always sounds blunt", "Only in writing"], answer: "Yes – for plans it's totally normal",
        tip: "„Ich will“ can sound blunt when you order in a café – for plans and resolutions it's normal." },
      { type: "gap", prompt: "Your coffee resolution:",
        sentence: "Ich will weniger Kaffee ___.", options: ["trinken", "trinke", "getrunken"], answer: "trinken",
        tip: "With will / möchte, the second verb goes to the end – unchanged: Ich will … trinken." },
      { type: "build", prompt: "Build: „From now on, I learn German every day.“",
        answer: "Ab jetzt lerne ich jeden Tag Deutsch.", extra: ["lernen", "Woche"] }
    ]
  },

    {
    id: "2026-12-31",
    date: "2026-12-31",
    time: "12:30",
    title: "📱 „Frohes Neues!“ – and you freeze?",
    subtitle: "8 easy replies",
    cover: "assets/covers/2026-12-31.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "Your friend texts „Frohes Neues!“. You reply:",
        options: ["„Danke, dir auch!“", "„Danke, Ihnen auch!“", "„Guten Rutsch!“"], answer: "„Danke, dir auch!“",
        tip: "dir = friend · Ihnen = formal" },
      { type: "choose", prompt: "Your landlord says „Frohes neues Jahr!“. You reply:",
        options: ["„Danke, Ihnen auch!“", "„Danke, dir auch!“", "„Prost!“"], answer: "„Danke, Ihnen auch!“" },
      { type: "choose", prompt: "„Gleichfalls!“ means…",
        options: ["Same to you!", "Cheers!", "Good night!"], answer: "Same to you!" },
      { type: "gap", prompt: "Wish someone health for the new year:",
        sentence: "Ein ___ neues Jahr!", options: ["gesundes", "gesund", "gesunde"], answer: "gesundes" },
      { type: "build", prompt: "Build the formal reply: „Thanks, you too!“ (to your boss)",
        answer: "Danke, Ihnen auch!", extra: ["dir", "Sie"] }
    ]
  },

    {
    id: "2026-12-30",
    date: "2026-12-30",
    title: "🎆 Don't just say „Happy New Year“",
    subtitle: "8 phrases for Silvester",
    cover: "assets/covers/2026-12-30.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "It's 30 December. What do you wish your colleague?",
        options: ["„Guten Rutsch!“", "„Frohe Weihnachten!“", "„Gute Besserung!“"], answer: "„Guten Rutsch!“",
        tip: "Guten Rutsch! = before midnight. After midnight: Frohes neues Jahr!" },
      { type: "choose", prompt: "„Was machst du an Silvester?“ means…",
        options: ["What are you doing on New Year's Eve?", "Where were you at Christmas?", "Do you have fireworks?"], answer: "What are you doing on New Year's Eve?" },
      { type: "choose", prompt: "Glasses up at midnight! You say:",
        options: ["„Prost! Auf das neue Jahr!“", "„Guten Appetit!“", "„Komm gut nach Hause!“"], answer: "„Prost! Auf das neue Jahr!“" },
      { type: "gap", prompt: "Your plans for New Year's Day:",
        sentence: "___ 1. Januar schlafe ich lange.", options: ["Am", "Um", "An"], answer: "Am",
        tip: "an Silvester · um Mitternacht · am 1. Januar" },
      { type: "build", prompt: "Build: „At midnight, we toast.“",
        answer: "Um Mitternacht stoßen wir an.", extra: ["Am", "Im"] }
    ]
  },

    {
    id: "2026-12-29",
    date: "2026-12-29",
    title: "💊 Sick in Germany?",
    subtitle: "8 sentences for the pharmacy",
    cover: "assets/covers/2026-12-29.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "Your head hurts. You say:",
        options: ["„Ich habe Kopfschmerzen.“", "„Ich habe Halsschmerzen.“", "„Ich habe Fieber.“"], answer: "„Ich habe Kopfschmerzen.“" },
      { type: "choose", prompt: "„Haben Sie ein Schmerzmittel?“ means…",
        options: ["Do you have a painkiller?", "Do you have a prescription?", "Are you in pain?"], answer: "Do you have a painkiller?" },
      { type: "choose", prompt: "You want to know when to take the medicine:",
        options: ["„Vor oder nach dem Essen?“", "„Ich habe ein Rezept.“", "„Ich habe Fieber.“"], answer: "„Vor oder nach dem Essen?“",
        tip: "vor = before · nach = after – dem Essen = the meal" },
      { type: "gap", prompt: "Tell them about your allergy:",
        sentence: "Ich bin allergisch ___ Penicillin.", options: ["gegen", "für", "mit"], answer: "gegen",
        tip: "allergisch gegen … = allergic to …" },
      { type: "build", prompt: "Build: „How often should I take it?“",
        answer: "Wie oft soll ich das nehmen?", extra: ["bin", "Essen"] }
    ]
  },

    {
    id: "2026-12-28",
    date: "2026-12-28",
    title: "☕ Stop saying „Ich will“",
    subtitle: "It can sound blunt – 8 polite ways to order",
    cover: "assets/covers/2026-12-28.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "The most polite way to order in a café:",
        options: ["„Ich hätte gern einen Kaffee.“", "„Ich will einen Kaffee.“", "„Kaffee. Jetzt.“"], answer: "„Ich hätte gern einen Kaffee.“" },
      { type: "choose", prompt: "„Ich will“ means…",
        options: ["I want (can sound blunt)", "I would like (polite)", "I had (past)"], answer: "I want (can sound blunt)",
        tip: "Ich hätte gern / Ich möchte = I'd like – polite!" },
      { type: "choose", prompt: "„Könnte ich noch einen Kaffee bekommen?“ means…",
        options: ["Could I get another coffee?", "Can I pay for the coffee?", "Do you have coffee?"], answer: "Could I get another coffee?" },
      { type: "gap", prompt: "You want to start ordering:",
        sentence: "Ich würde gern ___.", options: ["bestellen", "bezahlen", "bekommen"], answer: "bestellen" },
      { type: "build", prompt: "Build: „I'd like a coffee.“ (the classic!)",
        answer: "Ich hätte gern einen Kaffee.", extra: ["will", "bin"] }
    ]
  },

    {
    id: "2026-12-27",
    date: "2026-12-27",
    title: "🛑 Stop saying only „sehr“!",
    subtitle: "8 words that make you sound natural",
    cover: "assets/covers/2026-12-27.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Das ist ziemlich teuer.“ means…",
        options: ["That's quite expensive.", "That's super cheap.", "That's totally free."], answer: "That's quite expensive.",
        tip: "ziemlich = quite – a bit less than sehr." },
      { type: "choose", prompt: "You're super tired. A natural way to say it:",
        options: ["„Ich bin total müde.“", "„Ich bin müde total.“", "„Total ich bin müde.“"], answer: "„Ich bin total müde.“",
        tip: "The word goes right before the adjective: total müde." },
      { type: "choose", prompt: "„Das ist echt lecker!“ means…",
        options: ["That's really tasty!", "That's not tasty.", "That's a bit tasty."], answer: "That's really tasty!" },
      { type: "gap", prompt: "The film was super exciting:",
        sentence: "Der Film war ___ spannend.", options: ["super", "nervös", "teuer"], answer: "super" },
      { type: "build", prompt: "Build: „I'm incredibly nervous.“",
        answer: "Ich bin wahnsinnig nervös.", extra: ["habe", "ist"] }
    ]
  },

    {
    id: "2026-12-26",
    date: "2026-12-26",
    title: "🎁 Was hast du bekommen? einen · eine · ein",
    subtitle: "Talk about your Christmas presents",
    cover: "assets/covers/2026-12-26.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You got a voucher (der Gutschein). You say:",
        options: ["„Ich habe einen Gutschein bekommen.“", "„Ich habe ein Gutschein bekommen.“", "„Ich habe eine Gutschein bekommen.“"], answer: "„Ich habe einen Gutschein bekommen.“" },
      { type: "choose", prompt: "You got a mug (die Tasse). You say: „Ich habe … bekommen.“",
        options: ["eine Tasse", "einen Tasse", "ein Tasse"], answer: "eine Tasse" },
      { type: "choose", prompt: "After „Ich habe … bekommen“, which word changes?",
        options: ["der: ein → einen", "die: eine → einen", "das: ein → einen"], answer: "der: ein → einen",
        tip: "Only der changes. Die and das stay the same." },
      { type: "gap", prompt: "You got a book (das Buch):",
        sentence: "Ich habe ___ Buch bekommen.", options: ["ein", "einen", "eine"], answer: "ein" },
      { type: "build", prompt: "Build: „I got a sweater.“ (der Pullover)",
        answer: "Ich habe einen Pullover bekommen.", extra: ["ein", "eine"] }
    ]
  },

    {
    id: "2026-12-25",
    date: "2026-12-25",
    title: "🎄 Bescherung & Weihnachtsspeck",
    subtitle: "Was heißt das?! #2 + Wörtlich #2",
    cover: "assets/covers/2026-12-25.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "At Christmas, „Bescherung“ is…",
        options: ["the moment you open your presents", "a Christmas church song", "a Christmas cookie"], answer: "the moment you open your presents",
        tip: "In Germany, the Bescherung is on Christmas Eve – the 24th!" },
      { type: "choose", prompt: "Literally, „Weihnachtsspeck“ means…",
        options: ["Christmas bacon", "Christmas tree", "Christmas cookie"], answer: "Christmas bacon",
        tip: "It really means the extra kilos after the holidays 😅" },
      { type: "choose", prompt: "Ben drops all the presents: „Das ist ja eine schöne Bescherung!“ He means…",
        options: ["What a mess!", "What nice presents!", "Merry Christmas!"], answer: "What a mess!" },
      { type: "gap", prompt: "Ben's New Year plan:",
        sentence: "Ab Januar mache ich ___. Gegen den Weihnachtsspeck!", options: ["Sport", "Speck", "Bescherung"], answer: "Sport" },
      { type: "build", prompt: "Build: „Oh no… I have Christmas bacon.“",
        answer: "Oh nein, ich habe Weihnachtsspeck.", extra: ["bin", "eine"] }
    ]
  },

    {
    id: "2026-12-24",
    date: "2026-12-24",
    title: "🎄 Christmas dinner: the perfect guest",
    subtitle: "8 phrases for a German Christmas dinner",
    cover: "assets/covers/2026-12-24.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You arrive at the door. You say:",
        options: ["„Danke für die Einladung!“", "„Danke für das Essen!“", "„Guten Appetit!“"], answer: "„Danke für die Einladung!“" },
      { type: "choose", prompt: "„Kann ich irgendwie helfen?“ means…",
        options: ["Can I help with anything?", "Can I have some more?", "Can I go home?"], answer: "Can I help with anything?" },
      { type: "choose", prompt: "You can't eat any more. You say:",
        options: ["„Nein danke, ich bin satt.“", "„Nein danke, ich bin voll.“", "„Nein danke, ich bin fertig.“"], answer: "„Nein danke, ich bin satt.“",
        tip: "„Ich bin voll“ means you're drunk! 🍷" },
      { type: "gap", prompt: "The food smells great:",
        sentence: "Das riecht ja ___!", options: ["lecker", "laut", "leer"], answer: "lecker" },
      { type: "build", prompt: "Build: „Thanks for the lovely evening!“",
        answer: "Vielen Dank für den schönen Abend!", extra: ["die", "bin"] }
    ]
  },

    {
    id: "2026-12-22",
    date: "2026-12-22",
    title: "🤔 Was heißt das?! #1: „Ohrwurm“",
    subtitle: "Ohr + Wurm = a song stuck in your head",
    cover: "assets/covers/2026-12-22.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Ohrwurm“ means…",
        options: ["a song stuck in your head", "a bug in your ear", "someone who listens to everything"], answer: "a song stuck in your head" },
      { type: "choose", prompt: "„Ohr“ means…",
        options: ["ear", "eye", "hair"], answer: "ear" },
      { type: "choose", prompt: "„Wurm“ means…",
        options: ["worm", "warm", "word"], answer: "worm",
        tip: "Ohr + Wurm = Ohrwurm – German loves gluing words together!" },
      { type: "gap", prompt: "A song won't leave your head:",
        sentence: "Oh nein, ich habe einen ___!", options: ["Ohrwurm", "Ohr", "Wurm"], answer: "Ohrwurm" },
      { type: "build", prompt: "Build: „Oh no, I have a song stuck in my head!“",
        answer: "Oh nein, ich habe einen Ohrwurm!", extra: ["eine", "bin"] }
    ]
  },
  {
    id: "2026-12-23",
    date: "2026-12-23",
    title: "🍅 Wörtlich #1: „Ich verstehe nur Bahnhof“",
    subtitle: "I only understand… train station?!",
    cover: "assets/covers/2026-12-23.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Ich verstehe nur Bahnhof“ really means…",
        options: ["I don't understand a thing", "I only like trains", "I'm at the train station"], answer: "I don't understand a thing" },
      { type: "choose", prompt: "Literally, „Bahnhof“ means…",
        options: ["train station", "bus stop", "airport"], answer: "train station" },
      { type: "choose", prompt: "Someone explains grammar way too fast. You say:",
        options: ["„Ich verstehe nur Bahnhof.“", "„Ich verstehe alles.“", "„Ich bin am Bahnhof.“"], answer: "„Ich verstehe nur Bahnhof.“",
        tip: "It's like „It's all Greek to me“ in English." },
      { type: "gap", prompt: "Complete Ben's line:",
        sentence: "Grammatik? Ich verstehe nur ___!", options: ["Bahnhof", "Zug", "Flughafen"], answer: "Bahnhof" },
      { type: "build", prompt: "Build: „I don't understand a thing.“ (the German way!)",
        answer: "Ich verstehe nur Bahnhof.", extra: ["bin", "ist"] }
    ]
  },

    {
    id: "2026-12-21",
    date: "2026-12-21",
    title: "„Doch!“ – the word English doesn't have",
    subtitle: "Answer negative questions like a German",
    cover: "assets/covers/2026-12-21.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Hast du keinen Hunger?“ – You ARE hungry. You say:",
        options: ["Doch!", "Ja!", "Nein!"], answer: "Doch!",
        tip: "A question with „nicht“ or „kein“ + you mean yes → „Doch!“" },
      { type: "choose", prompt: "„Hast du Hunger?“ (normal question) – You are hungry. You say:",
        options: ["Ja!", "Doch!", "Nein!"], answer: "Ja!",
        tip: "Normal question → ja. Negative question → doch." },
      { type: "choose", prompt: "„Doch!“ means…",
        options: ["Yes, actually!", "No, never!", "Maybe later."], answer: "Yes, actually!" },
      { type: "gap", prompt: "„Kommst du nicht mit?“ – You want to come:",
        sentence: "___, ich komme mit!", options: ["Doch", "Ja", "Nein"], answer: "Doch" },
      { type: "build", prompt: "„Hast du keine Zeit?“ Build: „Yes, I do have time.“",
        answer: "Doch, ich habe Zeit.", extra: ["bin", "ist"] }
    ]
  },

    {
    id: "2026-12-20",
    date: "2026-12-20",
    title: "Nebenjob: Lieferung & Lager 📦",
    subtitle: "7 phrases for delivery & warehouse",
    cover: "assets/covers/2026-12-20.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You're at the door with food. You say:",
        options: ["„Lieferung für Müller?“", "„Äh… Essen?“", "„Was darf's sein?“"], answer: "„Lieferung für Müller?“" },
      { type: "choose", prompt: "„Welcher Stock?“ means…",
        options: ["Which floor?", "Which street?", "Which stick?"], answer: "Which floor?" },
      { type: "choose", prompt: "In the warehouse you hold a box and don't know where to put it. You ask:",
        options: ["„Wo kommt das hin?“", "„Woher kommst du?“", "„Wie spät ist es?“"], answer: "„Wo kommt das hin?“",
        tip: "Not sure? „Einen Moment, ich frage kurz meine Kollegin.“" },
      { type: "gap", prompt: "The customer needs to sign:",
        sentence: "Können Sie hier ___?", options: ["unterschreiben", "unterhalten", "übernachten"], answer: "unterschreiben" },
      { type: "build", prompt: "Nobody opens the door. Build: „Can you take this for your neighbour?“",
        answer: "Können Sie das für Ihren Nachbarn annehmen?", extra: ["Tour", "Stock"],
        tip: "Very common in Germany – neighbours take in each other's parcels." }
    ]
  },

    {
    id: "2026-12-19",
    date: "2026-12-19",
    title: "Nebenjob: Café & Restaurant ☕",
    subtitle: "7 phrases you'll say all day",
    cover: "assets/covers/2026-12-19.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "A guest walks up to the counter. You say:",
        options: ["„Was darf's sein?“", "„Was ist los?“", "„Wie bitte?“"], answer: "„Was darf's sein?“" },
      { type: "choose", prompt: "„Zum Hieressen oder zum Mitnehmen?“ means…",
        options: ["For here or to go?", "Hot or cold?", "Cash or card?"], answer: "For here or to go?" },
      { type: "choose", prompt: "The guests want to pay. You ask:",
        options: ["„Zusammen oder getrennt?“", "„Haben Sie reserviert?“", "„Kommt sofort!“"], answer: "„Zusammen oder getrennt?“",
        tip: "Very German: friends often pay separately – „getrennt“." },
      { type: "gap", prompt: "Are you ready to order?",
        sentence: "Haben Sie schon ___?", options: ["gewählt", "gegessen", "gewaschen"], answer: "gewählt",
        tip: "Customers get „Sie“, colleagues get „du“." },
      { type: "build", prompt: "Build: „What would you like to drink?“",
        answer: "Was möchten Sie trinken?", extra: ["Kasse", "Tisch"] }
    ]
  },

    {
    id: "2026-12-18",
    date: "2026-12-18",
    title: "Beim Friseur ✂️",
    subtitle: "8 salon phrases – cut, colour, style",
    cover: "assets/covers/2026-12-18.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "The stylist says „Drei Millimeter?“ with the clippers. What does it mean?",
        options: ["3 mm of hair stays on your head", "3 mm of hair comes off", "3 minutes of cutting"],
        answer: "3 mm of hair stays on your head",
        tip: "With the clippers, the number is what STAYS on your head – not what comes off! 😱" },
      { type: "choose", prompt: "„Ich hätte gern einen Pony.“ means…",
        options: ["I'd like bangs.", "I'd like a small horse.", "I'd like a ponytail."], answer: "I'd like bangs.",
        tip: "Pony = bangs (fringe). Not the horse 🐴" },
      { type: "choose", prompt: "You want highlights. You say:",
        options: ["„Ich möchte Strähnchen.“", "„Ich möchte Stufen.“", "„Ich möchte eine Haarkur.“"], answer: "„Ich möchte Strähnchen.“" },
      { type: "gap", prompt: "Just a trim, please:",
        sentence: "Nur die ___, bitte.", options: ["Spitzen", "Seiten", "Stufen"], answer: "Spitzen" },
      { type: "build", prompt: "Build: „Longer on top, short on the sides.“",
        answer: "Oben länger, an den Seiten kurz.", extra: ["Pony", "Haarkur"],
        tip: "Happy with your new look? Round up and say „Stimmt so!“" }
    ]
  },

    {
    id: "2026-12-17",
    date: "2026-12-17",
    title: "Calling an Amt 📞",
    subtitle: "8 phrases to book, change or cancel",
    cover: "assets/covers/2026-12-17.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You want to make an appointment. You say:",
        options: ["„Ich möchte einen Termin vereinbaren.“", "„Ich möchte einen Termin verkaufen.“", "„Ich möchte einen Termin verlieren.“"],
        answer: "„Ich möchte einen Termin vereinbaren.“" },
      { type: "choose", prompt: "„Einen Moment, ich verbinde Sie.“ means…",
        options: ["One moment, I'll put you through.", "One moment, I'll call you back.", "One moment, I'll hang up."],
        answer: "One moment, I'll put you through.",
        tip: "…and then you're usually back in the hold music 🎶😅" },
      { type: "choose", prompt: "You can't come to your appointment. You say:",
        options: ["„Ich muss meinen Termin leider absagen.“", "„Ich möchte einen Termin vereinbaren.“", "„Worum geht es?“"],
        answer: "„Ich muss meinen Termin leider absagen.“",
        tip: "Keep your letter ready – they often ask for your Aktenzeichen (reference number)." },
      { type: "gap", prompt: "You want to reschedule:",
        sentence: "Ich möchte meinen Termin ___.", options: ["verschieben", "verschenken", "verstehen"], answer: "verschieben" },
      { type: "build", prompt: "Build: „Can you send me that by email?“",
        answer: "Können Sie mir das per E-Mail schicken?", extra: ["gehen", "Termin"],
        tip: "On the phone, say goodbye with „Auf Wiederhören!“ – not „Auf Wiedersehen“." }
    ]
  },

    {
    id: "2026-12-16",
    date: "2026-12-16",
    title: "„Guten Rutsch!“",
    subtitle: "What Germans really say at Christmas",
    cover: "assets/covers/2026-12-16.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Guten Rutsch!“ means…",
        options: ["Have a good start into the new year!", "Have a good slide in the snow!", "Merry Christmas!"],
        answer: "Have a good start into the new year!",
        tip: "„Rutsch“ = slide – but „Guten Rutsch!“ = have a good start into the new year." },
      { type: "choose", prompt: "It's 2 January. You meet your neighbour. You say:",
        options: ["„Frohes Neues!“", "„Guten Rutsch!“", "„Frohes Fest!“"], answer: "„Frohes Neues!“",
        tip: "„Guten Rutsch“ only before New Year. After midnight: „Frohes Neues!“ – until mid-January." },
      { type: "choose", prompt: "A colleague says „Schöne Feiertage!“. The perfect reply:",
        options: ["„Danke, gleichfalls!“", "„Bitte schön!“", "„Gute Besserung!“"], answer: "„Danke, gleichfalls!“" },
      { type: "gap", prompt: "Midnight on New Year's Eve 🥂",
        sentence: "„___ Neujahr!“", options: ["Prost", "Frohes", "Guten"], answer: "Prost" },
      { type: "build", prompt: "Build your wish before the holidays: „Happy holidays and a happy New Year!“",
        answer: "Schöne Feiertage und guten Rutsch!", extra: ["gleichfalls", "Fest"] }
    ]
  },

    {
    id: "2026-12-15",
    date: "2026-12-15",
    title: "Calling in sick 🤒",
    subtitle: "8 phrases for your boss",
    cover: "assets/covers/2026-12-15.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„I have a cold“ in German:",
        options: ["„Ich bin erkältet.“", "„Ich habe eine Kälte.“", "„Ich bin kalt.“"], answer: "„Ich bin erkältet.“",
        tip: "„Kälte“ is cold weather. A cold is „eine Erkältung“." },
      { type: "choose", prompt: "„Ich melde mich krank.“ means…",
        options: ["I'm calling in sick.", "I'm getting sick.", "I'm sick of it."], answer: "I'm calling in sick." },
      { type: "choose", prompt: "Your colleague is sick. You say:",
        options: ["„Gute Besserung!“", "„Guten Appetit!“", "„Viel Spaß!“"], answer: "„Gute Besserung!“" },
      { type: "gap", prompt: "You have a fever:",
        sentence: "Ich habe ___.", options: ["Fieber", "Kälte", "krank"], answer: "Fieber" },
      { type: "build", prompt: "Build: „I'm staying home today.“",
        answer: "Ich bleibe heute zu Hause.", extra: ["gehe", "Arzt"],
        tip: "Tell your boss before work starts. From day 4 you usually need a sick note." }
    ]
  },
  {
    id: "2026-12-14",
    date: "2026-12-14",
    title: "„Hast du Lust?“",
    subtitle: "8 ways to answer",
    cover: "assets/covers/2026-12-14.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Hast du Lust auf Kino?“ means…",
        options: ["Do you feel like going to the cinema?", "Do you love the cinema?", "Are you lost at the cinema?"],
        answer: "Do you feel like going to the cinema?",
        tip: "„Lust“ just means: feel like it. Nothing more!" },
      { type: "choose", prompt: "You'd love to go. You say:",
        options: ["„Gerne!“", "„Mal schauen.“", "„Leider keine Zeit.“"], answer: "„Gerne!“" },
      { type: "choose", prompt: "„Mal schauen.“ is…",
        options: ["a polite maybe", "a clear yes", "a clear no"], answer: "a polite maybe" },
      { type: "gap", prompt: "You feel like pizza:",
        sentence: "Ich habe Lust ___ Pizza.", options: ["auf", "für", "mit"], answer: "auf",
        tip: "Lust auf + a thing: „Ich habe Lust auf Pizza.“" },
      { type: "build", prompt: "Build: „Not today, sorry.“",
        answer: "Heute nicht, sorry.", extra: ["Klar!", "Lust"] }
    ]
  },

    {
    id: "2026-12-13",
    date: "2026-12-13",
    title: "„Wie war dein Wochenende?“",
    subtitle: "8 answers better than „gut“",
    cover: "assets/covers/2026-12-13.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "Your weekend was way too short. You say:",
        options: ["„Viel zu kurz!“", "„Viel zu lang!“", "„Ganz kurz.“"], answer: "„Viel zu kurz!“" },
      { type: "choose", prompt: "„Anstrengend.“ means…",
        options: ["Exhausting.", "Exciting.", "Relaxing."], answer: "Exhausting." },
      { type: "choose", prompt: "You travelled at the weekend:",
        options: ["„Ich war unterwegs.“", "„Ich hab nur gechillt.“", "„Ich hab gearbeitet.“"], answer: "„Ich war unterwegs.“" },
      { type: "gap", prompt: "Don't stop at „gut“ – ask back:",
        sentence: "Gut! Und ___?", options: ["deins", "dein", "du"], answer: "deins",
        tip: "„Gut.“ alone ends the chat – add a detail and ask „Und deins?“" },
      { type: "build", prompt: "Build: „I just chilled.“",
        answer: "Ich hab nur gechillt.", extra: ["war", "viel"] }
    ]
  },
  {
    id: "2026-12-12",
    date: "2026-12-12",
    title: "„Was machst du beruflich?“",
    subtitle: "8 ways to say what you do",
    cover: "assets/covers/2026-12-12.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„I'm an engineer“ in German:",
        options: ["„Ich bin Ingenieur.“", "„Ich bin ein Ingenieur.“", "„Ich habe Ingenieur.“"], answer: "„Ich bin Ingenieur.“",
        tip: "No „ein“ before your job." },
      { type: "choose", prompt: "You work at Siemens:",
        options: ["„Ich arbeite bei Siemens.“", "„Ich arbeite als Siemens.“", "„Ich bin Siemens.“"], answer: "„Ich arbeite bei Siemens.“",
        tip: "bei + company" },
      { type: "choose", prompt: "„Ich bin in Elternzeit.“ means…",
        options: ["I'm on parental leave.", "I'm on holiday.", "I'm retired."], answer: "I'm on parental leave." },
      { type: "gap", prompt: "You're doing an apprenticeship:",
        sentence: "Ich mache eine ___.", options: ["Ausbildung", "Arbeit", "Jobsuche"], answer: "Ausbildung" },
      { type: "build", prompt: "Build: „I work as a nurse.“",
        answer: "Ich arbeite als Pflegerin.", extra: ["ein", "bei"],
        tip: "Don't stop there – ask back: „Und du? Was machst du?“" }
    ]
  },

    {
    id: "2026-12-11",
    date: "2026-12-11",
    title: "„Keine Ahnung!“",
    subtitle: "8 ways to say I don't know",
    cover: "assets/covers/2026-12-11.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "The most common way to say „No idea!“:",
        options: ["„Keine Ahnung!“", "„Kein Ding!“", "„Gute Frage!“"], answer: "„Keine Ahnung!“" },
      { type: "choose", prompt: "„Weiß der Geier!“ means…",
        options: ["Who knows!", "The bird is clever.", "I know it!"], answer: "Who knows!" },
      { type: "choose", prompt: "Your boss asks something you don't know. Best answer:",
        options: ["„Ich bin mir nicht sicher, ich frage nach.“", "„Null Plan.“", "„Weiß der Geier!“"],
        answer: "„Ich bin mir nicht sicher, ich frage nach.“",
        tip: "At work, add a next step: „ich frage nach“ = I'll check." },
      { type: "gap", prompt: "„Kommst du am Samstag?“ – you're not sure yet:",
        sentence: "Mal ___.", options: ["sehen", "gehen", "kommen"], answer: "sehen" },
      { type: "build", prompt: "Build: „It depends.“",
        answer: "Kommt drauf an.", extra: ["Ahnung", "Null"],
        tip: "Your answer can be short – just don't end the conversation." }
    ]
  },
  {
    id: "2026-12-10",
    date: "2026-12-10",
    title: "Weihnachtsmarkt 🎄",
    subtitle: "8 phrases for the Christmas market",
    cover: "assets/covers/2026-12-10.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Pfand“ means…",
        options: ["a deposit you get back", "a tip for the seller", "a Christmas tax"], answer: "a deposit you get back",
        tip: "Pfand is not a fee: bring the mug back and get your money." },
      { type: "choose", prompt: "You want your Glühwein with a shot of rum:",
        options: ["„Mit Schuss.“", "„Ohne Alkohol.“", "„Prost!“"], answer: "„Mit Schuss.“" },
      { type: "choose", prompt: "You want to keep the mug as a souvenir:",
        options: ["„Ich behalte die Tasse.“", "„Ich bring die Tasse zurück.“", "„Was kostet das Pfand?“"],
        answer: "„Ich behalte die Tasse.“" },
      { type: "gap", prompt: "Ask if you can pay by card:",
        sentence: "Kann ich mit Karte ___?", options: ["zahlen", "kaufen", "bringen"], answer: "zahlen",
        tip: "Many stands still take cash only – ask first." },
      { type: "build", prompt: "Build: „A mulled wine, please.“",
        answer: "Einen Glühwein, bitte.", extra: ["Tasse", "Prost!"] }
    ]
  },
    {
    id: "2026-12-09",
    date: "2026-12-09",
    title: "„Gut zu wissen!“",
    subtitle: "8 tiny phrases to sound fluent",
    cover: "assets/covers/2026-12-09.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You meet someone for the first time. You say:",
        options: ["„Freut mich!“", "„Krass!“", "„Passt!“"], answer: "„Freut mich!“" },
      { type: "choose", prompt: "A friend says „danke“. You answer:",
        options: ["„Kein Ding!“", "„Echt jetzt?“", "„Ach so!“"], answer: "„Kein Ding!“" },
      { type: "choose", prompt: "You meet your new boss. The formal version is:",
        options: ["„Freut mich, Sie kennenzulernen.“", "„Freut mich, dich kennenzulernen.“", "„Kein Ding!“"],
        answer: "„Freut mich, Sie kennenzulernen.“",
        tip: "With your boss or new people, make it formal: Sie." },
      { type: "gap", prompt: "„Friday at 8?“ – you like the plan:",
        sentence: "Klingt ___!", options: ["gut", "krass", "so"], answer: "gut" },
      { type: "build", prompt: "Build: „Good to know!“",
        answer: "Gut zu wissen!", extra: ["Ach", "so"],
        tip: "These phrases are tiny, but they show you're really listening." }
    ]
  },
  {
    id: "2026-12-08",
    date: "2026-12-08",
    title: "„Wie bitte?“",
    subtitle: "8 ways to say you didn't get it",
    cover: "assets/covers/2026-12-08.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You didn't understand. What is always safe to say?",
        options: ["„Wie bitte?“", "„Was?“", "„Ja!“"], answer: "„Wie bitte?“",
        tip: "Just „Was?“ sounds rude." },
      { type: "choose", prompt: "„Ich verstehe nur Bahnhof.“ means…",
        options: ["I understand nothing at all", "I only read train signs", "I'm at the train station"],
        answer: "I understand nothing at all" },
      { type: "choose", prompt: "The most polite way to ask someone to repeat:",
        options: ["„Können Sie das wiederholen?“", "„Noch mal?“", "„Was?“"],
        answer: "„Können Sie das wiederholen?“" },
      { type: "gap", prompt: "The baker speaks way too fast:",
        sentence: "Etwas ___, bitte.", options: ["langsamer", "schneller", "mehr"], answer: "langsamer" },
      { type: "build", prompt: "Build: „I didn't understand it.“",
        answer: "Ich hab's nicht verstanden.", extra: ["Was", "Bahnhof"],
        tip: "Asking is not a mistake. Saying „Ja“ to everything is!" }
    ]
  },
  {
    id: "2026-12-07",
    date: "2026-12-07",
    title: "Falsche Freunde",
    subtitle: "8 false friends that trip up everyone",
    cover: "assets/covers/2026-12-07.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "What does „Gift“ mean in German?",
        options: ["poison", "a present", "a gift card"], answer: "poison",
        tip: "A present is „ein Geschenk“." },
      { type: "choose", prompt: "Your boss in German is your…",
        options: ["Chef", "Koch", "Handy"], answer: "Chef" },
      { type: "choose", prompt: "It's 35 °C outside. What do you say?",
        options: ["„Mir ist heiß.“", "„Ich bin heiß.“", "„Ich bin warm.“"], answer: "„Mir ist heiß.“" },
      { type: "gap", prompt: "„I'll get a water.“ – complete:",
        sentence: "Ich ___ ein Wasser.", options: ["bekomme", "werde", "bin"], answer: "bekomme" },
      { type: "build", prompt: "Build: „I'm becoming a teacher.“",
        answer: "Ich werde Lehrer.", extra: ["bekomme", "Mist"],
        tip: "To become = „werden“, not „bekommen“." }
    ]
  },

    {
    id: "2026-12-06",
    date: "2026-12-06",
    title: "„Halb drei“",
    subtitle: "The German clock",
    cover: "assets/covers/2026-12-06.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "„Halb drei“ is…",
        options: ["2:30", "3:30", "3:15"],
        answer: "2:30",
        tip: "„halb“ always points to the next hour: halb drei = half way to three." },
      { type: "choose", prompt: "3:15 in German:",
        options: ["„Viertel nach drei“", "„Viertel vor drei“", "„Halb vier“"],
        answer: "„Viertel nach drei“" },
      { type: "choose", prompt: "„Fünf vor halb vier“ is…",
        options: ["3:25", "3:35", "4:25"],
        answer: "3:25" },
      { type: "gap", prompt: "It's 3:45:",
        sentence: "___ vor vier.",
        options: ["Viertel", "Halb", "Zehn"],
        answer: "Viertel" },
      { type: "build", prompt: "Ask your friend: Shall we meet at 2:30?",
        answer: "Treffen wir uns um halb drei?",
        extra: ["vier", "nach"],
        tip: "For trains and appointments, Germans use the 24-hour clock: fünfzehn Uhr dreißig – always safe." }
    ]
  },
  {
    id: "2026-12-05",
    date: "2026-12-05",
    title: "„Hat's geschmeckt?“",
    subtitle: "8 ways to answer the waiter",
    cover: "assets/covers/2026-12-05.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "The waiter asks „Hat's geschmeckt?“ – you're full. You say:",
        options: ["„Ja, ich bin satt!“", "„Ja, ich bin voll!“", "„Ja, ich bin kalt!“"],
        answer: "„Ja, ich bin satt!“",
        tip: "Full is satt, not voll – „Ich bin voll“ means „I'm drunk“." },
      { type: "choose", prompt: "Which one means \"Compliments to the chef!\"?",
        options: ["„Kompliment an die Küche!“", "„Perfekt gewürzt!“", "„Ganz okay.“"],
        answer: "„Kompliment an die Küche!“" },
      { type: "choose", prompt: "„Etwas zu salzig.“ means…",
        options: ["A bit too salty.", "A bit too sweet.", "Perfectly seasoned."],
        answer: "A bit too salty." },
      { type: "gap", prompt: "Complain politely – the food was cold:",
        sentence: "___ war es kalt.",
        options: ["Leider", "Lecker", "Danke"],
        answer: "Leider",
        tip: "Germans really want to know – if something was wrong, say it kindly with „leider“." },
      { type: "build", prompt: "Tell the waiter: That was amazing!",
        answer: "Das war der Hammer!",
        extra: ["satt", "Küche"] }
    ]
  },
    {
    id: "2026-12-04",
    date: "2026-12-04",
    title: "„Na?“",
    subtitle: "8 ways to answer",
    cover: "assets/covers/2026-12-04.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "A colleague walks past and says „Na?“. It means…",
        options: ["Hey, how's it going?", "No?", "Goodbye!"],
        answer: "Hey, how's it going?" },
      { type: "choose", prompt: "„Na?“ – you're doing fine. The safe answer:",
        options: ["„Gut, und selbst?“", "„Gute Nacht!“", "„Nein, danke.“"],
        answer: "„Gut, und selbst?“",
        tip: "„Na?“ wants a short answer – two words, not your life story." },
      { type: "choose", prompt: "„Muss ja.“ means…",
        options: ["I'll survive.", "I must go.", "Yes, please."],
        answer: "I'll survive.",
        tip: "It's not negative – it's just German." },
      { type: "gap", prompt: "„Na?“ – not great, not terrible:",
        sentence: "Geht ___.",
        options: ["so", "gut", "ja"],
        answer: "so" },
      { type: "build", prompt: "Answer „Na?“: Good, and you?",
        answer: "Gut, und selbst?",
        extra: ["Muss", "nicht"],
        tip: "„Na?“ is casual – friends, colleagues, neighbours. Not your boss's boss." }
    ]
  },
  {
    id: "2026-12-03",
    date: "2026-12-03",
    title: "„Schönen Feierabend!“",
    subtitle: "8 ways to say bye",
    cover: "assets/covers/2026-12-03.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "Your colleague says „Schönen Feierabend!“ You reply:",
        options: ["„Danke, dir auch!“", "„Gute Nacht!“", "„Guten Morgen!“"],
        answer: "„Danke, dir auch!“",
        tip: "Don't say „Gute Nacht“ when you leave at 5 – that's for bedtime." },
      { type: "choose", prompt: "„Bis morgen!“ means…",
        options: ["See you tomorrow!", "See you later!", "Take care!"],
        answer: "See you tomorrow!" },
      { type: "choose", prompt: "Which one is formal – for shops, offices and the doctor?",
        options: ["„Auf Wiedersehen!“", "„Ciao!“", "„Mach's gut!“"],
        answer: "„Auf Wiedersehen!“" },
      { type: "gap", prompt: "It's Friday. You say to your team:",
        sentence: "Schönes ___!",
        options: ["Wochenende", "Feierabend", "morgen"],
        answer: "Wochenende" },
      { type: "build", prompt: "Leaving work: Have a nice evening, see you tomorrow!",
        answer: "Schönen Feierabend, bis morgen!",
        extra: ["Gute", "Nacht"],
        tip: "bis + a time = see you then: bis morgen, bis Montag, bis gleich." }
    ]
  },
  {
    id: "2026-12-02",
    date: "2026-12-02",
    title: "„Beim Arzt“",
    subtitle: "8 phrases for the doctor's office",
    cover: "assets/covers/2026-12-02.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "The doctor asks „Was fehlt Ihnen?“ – that means…",
        options: ["What's wrong?", "What's missing?", "What's your name?"],
        answer: "What's wrong?" },
      { type: "choose", prompt: "You feel sick. You say:",
        options: ["„Mir ist schlecht.“", "„Ich bin schlecht.“", "„Ich habe einen Termin.“"],
        answer: "„Mir ist schlecht.“",
        tip: "Never say „Ich bin schlecht“ – that means you're bad at something." },
      { type: "choose", prompt: "Your throat hurts. You say:",
        options: ["„Ich habe Halsschmerzen.“", "„Ich habe Kopfschmerzen.“", "„Ich habe Fieber.“"],
        answer: "„Ich habe Halsschmerzen.“",
        tip: "Body part + schmerzen – and the doctor knows what hurts." },
      { type: "gap", prompt: "„Seit wann haben Sie das?“ – for three days:",
        sentence: "___ drei Tagen.",
        options: ["Seit", "Vor", "Um"],
        answer: "Seit" },
      { type: "build", prompt: "Ask the doctor for a sick note:",
        answer: "Können Sie mich krankschreiben?",
        extra: ["bin", "schlecht"] }
    ]
  },
  {
    id: "2026-12-01",
    date: "2026-12-01",
    title: "„Gleichfalls!“",
    subtitle: "8 ways to say \"same to you\"",
    cover: "assets/covers/2026-12-01.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "Your boss says „Schönes Wochenende!“ You reply:",
        options: ["„Ihnen auch!“", "„Dito!“", "„Euch auch!“"],
        answer: "„Ihnen auch!“",
        tip: "Sie – Ihnen auch. Du – Dir auch. A group – Euch auch." },
      { type: "choose", prompt: "You're sick. A friend says „Gute Besserung!“ You say:",
        options: ["„Danke!“", "„Danke, gleichfalls!“", "„Dir auch!“"],
        answer: "„Danke!“",
        tip: "Only say gleichfalls when the wish fits you both." },
      { type: "choose", prompt: "Which one is very casual and a little cheeky?",
        options: ["„Dito!“", "„Das wünsche ich Ihnen auch!“", "„Ebenfalls!“"],
        answer: "„Dito!“" },
      { type: "gap", prompt: "Your whole team says „Schönes Wochenende!“ You reply:",
        sentence: "___ auch!",
        options: ["Euch", "Dir", "Ihnen"],
        answer: "Euch" },
      { type: "build", prompt: "Reply warmly and formally: I wish you the same!",
        answer: "Das wünsche ich Ihnen auch!",
        extra: ["Dito", "ist"] }
    ]
  },
  {
    id: "2026-11-30",
    date: "2026-11-30",
    title: "„Unterwegs“",
    subtitle: "8 questions for train & bus",
    cover: "assets/covers/2026-11-30.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      { type: "choose", prompt: "You want to know the platform. You ask:",
        options: ["„Von welchem Gleis fährt der Zug ab?“", "„Wo muss ich aussteigen?“", "„Muss ich umsteigen?“"],
        answer: "„Von welchem Gleis fährt der Zug ab?“" },
      { type: "choose", prompt: "„Aussteigen“ means…",
        options: ["get off", "get on", "change trains"],
        answer: "get off",
        tip: "Einsteigen – get on. Aussteigen – get off. Umsteigen – change." },
      { type: "choose", prompt: "A „Haltestelle“ is…",
        options: ["a bus or tram stop", "a train platform", "a delay"],
        answer: "a bus or tram stop",
        tip: "Gleis is the platform. Haltestelle is the bus or tram stop." },
      { type: "gap", prompt: "Ask if the train is late:",
        sentence: "Hat der Zug ___?",
        options: ["Verspätung", "Gleis", "Haltestelle"],
        answer: "Verspätung" },
      { type: "build", prompt: "Ask: Does this train go to Frankfurt?",
        answer: "Fährt dieser Zug nach Frankfurt?",
        extra: ["Gleis", "aussteigen"] }
    ]
  },
  {
    id: "2026-11-29",
    date: "2026-11-29",
    title: "„Mit alles?“",
    subtitle: "Order a Döner like a local",
    cover: "assets/covers/2026-11-29.jpg",
    reel: "https://www.instagram.com/deutschin100/",  // replace with reel link after posting
    questions: [
      { type: "choose", prompt: "The Dönermann asks „Mit alles?“ – you want everything. You say:",
        options: ["„Ja, mit alles!“", "„Nur bar.“", "„Ich bin scharf.“"],
        answer: "„Ja, mit alles!“",
        tip: "Correct German is „mit allem“ – but everybody at the Döner shop says „mit alles“." },
      { type: "choose", prompt: "„Ich bin scharf“ actually means…",
        options: ["I'm hot (the flirty kind)", "I like it spicy", "I'm hungry"],
        answer: "I'm hot (the flirty kind)" },
      { type: "choose", prompt: "„Hier essen oder mitnehmen?“ – you want to take it away. You say:",
        options: ["„Zum Mitnehmen, bitte.“", "„Hier, bitte.“", "„Ohne Zwiebeln, bitte.“"],
        answer: "„Zum Mitnehmen, bitte.“",
        tip: "Remember: at the Döner shop, always bring cash – many say „Nur bar“." },
      { type: "gap", prompt: "„Sonst noch was?“ – you're done:",
        sentence: "Nein, danke. Das ___.",
        options: ["war's", "bar", "alles"],
        answer: "war's" },
      { type: "build", prompt: "Order: A Döner to take away, please.",
        answer: "Einen Döner zum Mitnehmen, bitte.",
        extra: ["Ich", "bin"] }
    ]
  },
  {
    id: "2026-11-28",
    date: "2026-11-28",
    title: "„Genau!“",
    subtitle: "8 ways to say \"exactly\"",
    cover: "assets/covers/2026-11-28.jpg",
    reel: "https://www.instagram.com/deutschin100/",  // replace with reel link after posting
    questions: [
      { type: "choose", prompt: "The clerk says „Sie sind also umgezogen?“ – that's right. You confirm:",
        options: ["„Genau.“", "„Ich bin richtig.“", "„Danke schön.“"],
        answer: "„Genau.“",
        tip: "„Ja“ answers a question. „Genau“ confirms what someone just said." },
      { type: "choose", prompt: "„Ich bin richtig“ actually means…",
        options: ["I'm the right person", "I'm right", "That's true"],
        answer: "I'm the right person",
        tip: "Never say „Ich bin richtig“ – say „Ich habe recht“ or „Du hast recht“." },
      { type: "choose", prompt: "Which one is the strongest yes?",
        options: ["„Hundertprozentig!“", "„Stimmt.“", "„Richtig.“"],
        answer: "„Hundertprozentig!“" },
      { type: "gap", prompt: "Agree politely with your boss:",
        sentence: "Da ___ Sie recht.",
        options: ["haben", "hast", "sind"],
        answer: "haben" },
      { type: "build", prompt: "Your friend makes a good point. Build: You're right!",
        answer: "Da hast du recht.",
        extra: ["bin", "richtig"] }
    ]
  },
  {
    id: "2026-11-27",
    date: "2026-11-27",
    title: "Mit Karte, bitte!",
    subtitle: "8 phrases at the Kasse",
    cover: "assets/covers/2026-11-27.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "„Brauchen Sie den Bon?“ – you don't want the receipt:",
        options: ["Nein danke.", "Danke schön!", "Mit Karte, bitte!", "Ja, hier!"],
        answer: "Nein danke.",
        tip: "„Bon“ = receipt."
      },
      {
        type: "choose",
        prompt: "Someone in the queue asks „Möchten Sie vor?“ – what do they mean?",
        options: ["You can go first.", "Do you need a bag?", "A second checkout just opened.", "Do you collect points?"],
        answer: "You can go first."
      },
      {
        type: "choose",
        prompt: "The cashier says „Sie können auflegen.“ What do you do?",
        options: ["Tap your card now", "Pack your bag", "Show your receipt", "Go to Kasse 2"],
        answer: "Tap your card now",
        tip: "„Sie können auflegen.“ = You can tap your card now. Then: just tap & smile 😊"
      },
      {
        type: "gap",
        prompt: "Fill the gap – the cashier asks:",
        sentence: "Mit Karte oder ___?",
        options: ["bar", "Bon", "Tüte"],
        answer: "bar",
        tip: "Card or cash? Finally… your moment: „Mit Karte, bitte!“"
      },
      {
        type: "build",
        prompt: "Build what the cashier asks: “Do you need a bag?”",
        answer: "Brauchen Sie eine Tüte?",
        extra: ["einen", "den"],
        tip: "Quick tip: always put the Warentrenner (the little divider bar) behind your items – Germans notice!"
      }
    ]
  },

  /* ---------- 26 Nov – Wo wohnst du? ---------- */
  {
    id: "2026-11-26",
    date: "2026-11-26",
    title: "Wo wohnst du?",
    subtitle: "10 phrases to describe where you live or work",
    cover: "assets/covers/2026-11-26.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "You live close to the train station. You say…",
        options: ["Ich wohne in der Nähe vom Bahnhof.", "Ich wohne im Bahnhof.", "Ich wohne nach dem Bahnhof.", "Ich wohne den Bahnhof."],
        answer: "Ich wohne in der Nähe vom Bahnhof."
      },
      {
        type: "choose",
        prompt: "What does „Ich wohne am Stadtrand.“ mean?",
        options: ["I live on the outskirts of town.", "I live in the city centre.", "I live on the main road.", "I live on the second floor."],
        answer: "I live on the outskirts of town."
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Mein Haus ist neben ___ Supermarkt.",
        options: ["dem", "der", "den"],
        answer: "dem",
        tip: "Wo? = a fixed location → Dativ! der Supermarkt → neben dem Supermarkt"
      },
      {
        type: "choose",
        prompt: "Which sentence means the same as „Mein Büro ist im Stadtzentrum.“?",
        options: ["Mein Büro liegt im Stadtzentrum.", "Mein Büro wohnt im Stadtzentrum.", "Mein Büro geht im Stadtzentrum.", "Mein Büro hat im Stadtzentrum."],
        answer: "Mein Büro liegt im Stadtzentrum.",
        tip: "You can use both: ist = liegt to describe a location."
      },
      {
        type: "build",
        prompt: "Build: “My office is behind the bank.”",
        answer: "Mein Büro ist hinter der Bank.",
        extra: ["dem", "neben"],
        tip: "die Bank → hinter der Bank (Dativ!)"
      }
    ]
  },
  /* ---------- 16 Nov – Keep a conversation going ---------- */
  {
    id: "2026-11-16",
    date: "2026-11-16",
    title: "Keep the conversation going!",
    subtitle: "7 German phrases",
    cover: "assets/covers/2026-11-16.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "Your friend says „Ich habe einen neuen Job!“ Show you're surprised:",
        options: ["Echt?", "Wie bitte?", "Danke schön!", "Keine Ursache!"],
        answer: "Echt?",
        tip: "Short reactions + simple questions show you're listening."
      },
      {
        type: "choose",
        prompt: "You didn't hear what someone said. You ask…",
        options: ["Wie bitte?", "Erzähl mal!", "Das ist interessant!", "Und dann?"],
        answer: "Wie bitte?"
      },
      {
        type: "choose",
        prompt: "What does „Ach so!“ mean?",
        options: ["Oh, I see!", "Oh no!", "So what?", "Really?"],
        answer: "Oh, I see!"
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Was ___ du?",
        options: ["meinst", "bist", "hast"],
        answer: "meinst",
        tip: "„Was meinst du?“ = What do you mean?"
      },
      {
        type: "build",
        prompt: "Build: “That's interesting!”",
        answer: "Das ist interessant!",
        extra: ["Ich", "sehr"]
      }
    ]
  },

  /* ---------- 17 Nov – Danke ---------- */
  {
    id: "2026-11-17",
    date: "2026-11-17",
    title: "Ways to reply to „Danke!“",
    subtitle: "7 replies",
    cover: "assets/covers/2026-11-17.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "Someone says „Danke!“ – reply friendly & polite:",
        options: ["Gern geschehen!", "Entschuldigung!", "Wie bitte?", "Tschüss!"],
        answer: "Gern geschehen!",
        tip: "„Gern geschehen!“ or „Bitte schön!“ sound friendly & polite."
      },
      {
        type: "choose",
        prompt: "With friends, the casual reply to „Danke!“ is…",
        options: ["Kein Problem!", "Wie geht's?", "Ach so!", "Guten Appetit!"],
        answer: "Kein Problem!"
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Keine ___!",
        options: ["Ursache", "Danke", "Bitte"],
        answer: "Ursache",
        tip: "„Keine Ursache!“ = Don't mention it!"
      },
      {
        type: "choose",
        prompt: "What does „Nicht dafür!“ mean?",
        options: ["Don't mention it!", "Not for that one!", "I don't want it.", "Not now!"],
        answer: "Don't mention it!"
      },
      {
        type: "build",
        prompt: "Reply to „Danke für deine Hilfe!“ – build: “No problem, always happy to!”",
        answer: "Kein Problem, immer gerne!",
        extra: ["Keine", "sehr"]
      }
    ]
  },

  /* ---------- 19 Nov – Entschuldigung ---------- */
  {
    id: "2026-11-19",
    date: "2026-11-19",
    title: "Reply to „Entschuldigung!“",
    subtitle: "7 natural ways to respond to „Sorry!“",
    cover: "assets/covers/2026-11-19.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "Someone bumps into you: „Entschuldigung!“ A relaxed reply:",
        options: ["Alles gut!", "Gern geschehen!", "Wie bitte?", "Echt?"],
        answer: "Alles gut!"
      },
      {
        type: "choose",
        prompt: "Someone says „Entschuldigung!“ to get your attention. You reply…",
        options: ["Ja, bitte?", "Macht nichts!", "Nicht schlimm!", "Keine Sorge!"],
        answer: "Ja, bitte?",
        tip: "„Entschuldigung!“ can mean both: Sorry! and Excuse me!"
      },
      {
        type: "choose",
        prompt: "Perfect reply after a small mistake (e.g. they stepped on your foot):",
        options: ["Macht nichts!", "Bitte schön!", "Und dir?", "Erzähl mal!"],
        answer: "Macht nichts!"
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Keine ___!",
        options: ["Sorge", "Problem", "Danke"],
        answer: "Sorge",
        tip: "„Keine Sorge!“ = Don't worry! (But: KEIN Problem.)"
      },
      {
        type: "build",
        prompt: "Build: “It's okay!”",
        answer: "Ist schon okay!",
        extra: ["nicht", "sehr"]
      }
    ]
  },

  /* ---------- 20 Nov – Bäckerei ---------- */
  {
    id: "2026-11-20",
    date: "2026-11-20",
    title: "Speak German at the Bäckerei",
    subtitle: "10 phrases to order with confidence",
    cover: "assets/covers/2026-11-20.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "The seller looks at you, but you're still deciding. You say…",
        options: ["Ich bin noch nicht so weit.", "Ich nehme das da.", "Stimmt so, danke!", "Ist das frisch gebacken?"],
        answer: "Ich bin noch nicht so weit."
      },
      {
        type: "choose",
        prompt: "You pay 4,60 € with a 5 € note. The cashier can keep the change:",
        options: ["Stimmt so, danke!", "Können Sie das einpacken?", "Was können Sie empfehlen?", "Ich nehme das da."],
        answer: "Stimmt so, danke!",
        tip: "„Stimmt so!“ tells the cashier: keep the change."
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Haben Sie etwas ohne ___?",
        options: ["Nüsse", "Tüte", "Stück"],
        answer: "Nüsse",
        tip: "ohne = without"
      },
      {
        type: "choose",
        prompt: "The polite way to ask for a piece of cake:",
        options: ["Ich hätte gern ein Stück davon.", "Gib mir ein Stück!", "Ich bin ein Stück davon.", "Ich habe ein Stück davon."],
        answer: "Ich hätte gern ein Stück davon.",
        tip: "Use polite phrases: „Ich hätte gern …“ or „Könnte ich …?“"
      },
      {
        type: "build",
        prompt: "Build: “Could I get a bag?”",
        answer: "Könnte ich eine Tüte bekommen?",
        extra: ["einen", "kann"]
      }
    ]
  },

  /* ---------- 21 Nov – Bus & Bahn tickets ---------- */
  {
    id: "2026-11-21",
    date: "2026-11-21",
    title: "Buying tickets in German",
    subtitle: "5 phrases for Bus & Bahn",
    cover: "assets/covers/2026-11-21.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "At the counter, you want a ticket to Berlin:",
        options: [
          "Ich hätte gerne eine Fahrkarte nach Berlin.",
          "Ich bin eine Fahrkarte nach Berlin.",
          "Ich habe gerne Berlin.",
          "Fahrkarte Berlin, gehen!"
        ],
        answer: "Ich hätte gerne eine Fahrkarte nach Berlin.",
        tip: "Fahrkarte = Ticket – both are used for bus & train tickets."
      },
      {
        type: "choose",
        prompt: "„Was kostet eine einfache Fahrt?“ asks…",
        options: ["How much is a one-way ticket?", "Is the trip easy?", "When does the train leave?", "Where is the platform?"],
        answer: "How much is a one-way ticket?"
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Ist das Deutschlandticket hier ___?",
        options: ["gültig", "günstig", "pünktlich"],
        answer: "gültig",
        tip: "gültig = valid"
      },
      {
        type: "choose",
        prompt: "The Deutschlandticket is NOT valid on…",
        options: ["IC & ICE trains", "Bus & Tram", "U-Bahn & S-Bahn", "RE & RB trains"],
        answer: "IC & ICE trains",
        tip: "Valid on local & regional transport – but not on long-distance trains."
      },
      {
        type: "build",
        prompt: "Build: “Can I pay by card?”",
        answer: "Kann ich mit Karte bezahlen?",
        extra: ["bei", "Sie"]
      }
    ]
  },

  /* ---------- 24 Nov – Wie geht's? ---------- */
  {
    id: "2026-11-24",
    date: "2026-11-24",
    title: "„Wie geht's?“",
    subtitle: "10 natural ways to answer",
    cover: "assets/covers/2026-11-24.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "You're feeling great. Someone asks „Wie geht's?“",
        options: ["Mir geht's super!", "Könnte besser sein.", "Geht so.", "Nicht so gut heute."],
        answer: "Mir geht's super!"
      },
      {
        type: "choose",
        prompt: "What does „Geht so.“ mean?",
        options: ["Just okay – not great, not terrible", "Everything's perfect!", "I have to go.", "Really bad."],
        answer: "Just okay – not great, not terrible"
      },
      {
        type: "gap",
        prompt: "Fill the gap",
        sentence: "Kann nicht ___.",
        options: ["klagen", "sagen", "fragen"],
        answer: "klagen",
        tip: "„Kann nicht klagen.“ = Can't complain."
      },
      {
        type: "choose",
        prompt: "After answering, ask back – to your boss (formal):",
        options: ["Und Ihnen?", "Und dir?", "Und selbst?", "Und dann?"],
        answer: "Und Ihnen?",
        tip: "Und dir? → friends · Und Ihnen? → formal · Und selbst? → casual & relaxed"
      },
      {
        type: "build",
        prompt: "Build: “Could be better.”",
        answer: "Könnte besser sein.",
        extra: ["gut", "ist"]
      }
    ]
  },

  /* ---------- 25 Nov – Eiskalt ---------- */
  {
    id: "2026-11-25",
    date: "2026-11-25",
    title: "Eiskalt!",
    subtitle: "10 ways to say it's cold",
    cover: "assets/covers/2026-11-25.jpg",
    reel: "https://www.instagram.com/deutschin100/",
    questions: [
      {
        type: "choose",
        prompt: "You feel cold. The correct way to say it:",
        options: ["Mir ist kalt.", "Ich bin kalt.", "Ich habe kalt.", "Es bin kalt."],
        answer: "Mir ist kalt.",
        tip: "„Ich bin kalt“ means… you're a cold person! 💙"
      },
      {
        type: "choose",
        prompt: "Which one is the COLDEST?",
        options: ["Ich erfriere!", "Es ist frisch.", "Es ist kühl.", "Es ist kalt."],
        answer: "Ich erfriere!",
        tip: "frisch → kühl → kalt → eiskalt → bitterkalt → … → Ich erfriere!"
      },
      {
        type: "choose",
        prompt: "„Wir haben Minusgrade.“ means…",
        options: ["It's below zero.", "We have a fever.", "We're losing points.", "It's getting warmer."],
        answer: "It's below zero."
      },
      {
        type: "gap",
        prompt: "Complete the famous German saying",
        sentence: "Es gibt kein schlechtes Wetter, nur falsche ___.",
        options: ["Kleidung", "Leute", "Tage"],
        answer: "Kleidung",
        tip: "There's no bad weather… only the wrong clothes!"
      },
      {
        type: "build",
        prompt: "Build: “I'm so cold!”",
        answer: "Mir ist so kalt!",
        extra: ["Ich", "bin"]
      }
    ]
  }
];

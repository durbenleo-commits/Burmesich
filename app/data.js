/* Kursinhalt. Reines Datenformat, damit Korrekturen leicht sind.
   Eintrag: [burmesisch=umschrift|burmesisch=umschrift, deutsch, notiz?]
   Mehrere Teile mit | ergeben zusätzlich eine Satzbau-Übung.
   typ "z" = Schriftzeichen (Deutsch = Laut), sonst Wörter und Sätze. */
const KURS = [
{id:"start", titel:"Erste Worte", lektionen:[
  {id:"hallo", titel:"Hallo und Danke", tipp:"Dieselbe Silbe bedeutet je nach Ton etwas anderes. In der Umschrift heißt la: hoch, la. kurz und knarrend, laʔ abgestoppt. Ohne Zeichen ist der Ton tief. Du musst das noch nicht können, lies es unter „Wörter“ bei Bedarf nach.", w:[
    ["မင်္ဂလာပါ=min: gə la ba","Hallo","Passt zu jeder Tageszeit, eher höflich."],
    ["ကျေးဇူးတင်ပါတယ်=kye: zu: tin ba dä","Danke"],
    ["ဟုတ်ကဲ့=houʔ kä.","Ja (höflich)"],
    ["မဟုတ်ဘူး=mə houʔ phu:","Nein, stimmt nicht"]]},
  {id:"gehts", titel:"Wie geht’s?", tipp:"လား am Satzende macht aus einer Aussage eine Ja/Nein-Frage. ပါ macht Sätze höflich.", w:[
    ["နေကောင်းလား=ne kaun: la:","Geht es dir gut?"],
    ["နေကောင်းပါတယ်=ne kaun: ba dä","Mir geht es gut"],
    ["ရပါတယ်=ya. ba dä","Kein Problem","Auch als Antwort auf „Danke“."],
    ["တောင်းပန်ပါတယ်=taun: ban ba dä","Entschuldigung"]]},
  {id:"tschuess", titel:"Tschüss sagen", tipp:"Ein festes Wort wie „Tschüss“ benutzt man im Alltag kaum. Man sagt, dass man jetzt geht.", w:[
    ["သွားတော့မယ်=thwa: dɔ. mä","Ich gehe jetzt (Tschüss)"],
    ["နောက်မှ=nauʔ hma.|တွေ့မယ်=twe. mä","Bis später"],
    ["တွေ့ရတာ=twe. ya. da|ဝမ်းသာပါတယ်=wun: tha ba dä","Freut mich, dich zu treffen"]]}
]},
{id:"schrift1", titel:"Schrift: Die ersten Zeichen", typ:"z", lektionen:[
  {id:"k", titel:"က ခ ဂ င", tipp:"Jeder Konsonant bringt von sich aus ein kurzes „a“ mit. က liest man also „ka“, nicht „k“. Ein h nach k oder p heißt: mit Hauch gesprochen. Beim t schreibt man das h davor (hta), weil th schon für den Laut in „thin“ steht.", w:[
    ["က=ka","ka","Zwei Bögen nebeneinander, k ohne Hauch."],
    ["ခ=kha","kha","k mit Hauch, wie in „Kanne“."],
    ["ဂ=ga","ga","Ein Bogen, unten offen."],
    ["င=nga","nga","ng wie in „singen“, aber am Anfang. Rechts offen."]]},
  {id:"s", titel:"စ ဆ ဇ ည", w:[
    ["စ=sa","sa","Scharfes s."],
    ["ဆ=hsa","hsa","Scharfes s mit Hauch."],
    ["ဇ=za","za","Weiches, summendes s wie in „Sonne“."],
    ["ည=nya","nya","Wie „nj“ in „Anja“."]]},
  {id:"v1", titel:"Vokale: a, i, u", tipp:"Vokale stehen als Zeichen um den Konsonanten herum. Hier üben wir sie alle an က.", w:[
    ["ကာ=ka (lang)","ka (lang)","ာ rechts: langes a."],
    ["ကိ=ki (kurz)","ki (kurz)","Kreis oben: kurzes i."],
    ["ကီ=ki (lang)","ki (lang)","Kreis mit Punkt oben: langes i."],
    ["ကု=ku (kurz)","ku (kurz)","Ein Strich unten: kurzes u."],
    ["ကူ=ku (lang)","ku (lang)","Zwei Striche unten: langes u."]]},
  {id:"v2", titel:"Vokale: e, ä, o", tipp:"Achtung: ေ steht vor dem Konsonanten, wird aber danach gesprochen.", w:[
    ["ကေ=ke","ke","ေ links: geschlossenes e wie in „Reh“."],
    ["ကဲ=kä","kä","Haken oben: offenes ä wie in „Bär“."],
    ["ကော=kɔ","kɔ","ေ und ာ zusammen: offenes o wie in „Sonne“."],
    ["ကို=ko","ko","Kreis oben und Strich unten: geschlossenes o wie in „Boot“."]]},
  {id:"ton", titel:"Die vier Töne", tipp:"Vergleiche: စာ (tief) heißt Text, စား (hoch) heißt essen, စ (knarrend) heißt anfangen, စပ် (gestoppt) heißt scharf. Die Töne sieht man in der Schrift, das ist ihr großer Vorteil.", w:[
    ["ကာ=ka","tief und lang","Kein Tonzeichen."],
    ["ကား=ka:","hoch und lang","Zwei Punkte း rechts."],
    ["က=ka.","kurz und knarrend","Ohne Vokalzeichen, sonst oft mit Punkt ့ unten."],
    ["ကပ်=kaʔ","abgestoppt","Endzeichen ် auf က, စ, တ oder ပ."]]}
]},
{id:"ich", titel:"Sich vorstellen", lektionen:[
  {id:"ichwort", titel:"Ich und du", tipp:"„Ich“ hängt davon ab, wer spricht: Männer sagen ကျွန်တော်, Frauen ကျွန်မ. Bei Namen wird aus ကျွန်တော် „mein“ mit einem Punkt: ကျွန်တော့်.", w:[
    ["ကျွန်တော်=kyə nɔ","ich (Mann)"],
    ["ကျွန်မ=kyə ma.","ich (Frau)"],
    ["နာမည်=na mä","Name"],
    ["ဘယ်လို=bä lo","wie"]]},
  {id:"name", titel:"Ich heiße …", w:[
    ["နာမည်=na mä|ဘယ်လို=bä lo|ခေါ်လဲ=khɔ lä:","Wie heißt du?"],
    ["ကျွန်တော့်=kyə nɔ.|နာမည်=na mä|အောင်=aun|ပါ=ba","Ich heiße Aung (Mann)"],
    ["ကျွန်မ=kyə ma.|နာမည်=na mä|လှ=hla.|ပါ=ba","Ich heiße Hla (Frau)"]]},
  {id:"herkunft", titel:"Woher ich komme", tipp:"က hinter einem Ort heißt „aus“ oder „von“.", w:[
    ["ဂျာမနီ=gya mə ni","Deutschland"],
    ["မြန်မာ=myan ma","Myanmar, burmesisch"],
    ["ဂျာမနီက=gya mə ni ga.|လာပါတယ်=la ba dä","Ich komme aus Deutschland"]]}
]},
{id:"zahlen", titel:"Zahlen", lektionen:[
  {id:"z5", titel:"1 bis 5", w:[
    ["တစ်=tiʔ","eins"],["နှစ်=hniʔ","zwei"],["သုံး=thoun:","drei"],["လေး=le:","vier"],["ငါး=nga:","fünf","Schreibt und spricht sich wie „Fisch“."]]},
  {id:"z10", titel:"6 bis 10", w:[
    ["ခြောက်=chauʔ","sechs"],["ခုနစ်=khun niʔ","sieben"],["ရှစ်=shiʔ","acht"],["ကိုး=ko:","neun"],["တစ်ဆယ်=tə zä","zehn"]]},
  {id:"ziffern", titel:"Ziffern lesen", typ:"z", tipp:"Preise, Hausnummern und Busse sind oft nur in burmesischen Ziffern angeschrieben. ၀ (null) sieht fast aus wie der Buchstabe ဝ (wa).", w:[
    ["၁=tiʔ","1"],["၂=hniʔ","2"],["၃=thoun:","3"],["၄=le:","4"],["၅=nga:","5"]]},
  {id:"ziffern2", titel:"Ziffern lesen, Teil 2", typ:"z", w:[
    ["၆=chauʔ","6"],["၇=khun niʔ","7"],["၈=shiʔ","8"],["၉=ko:","9"],["၀=thoun nya.","0"]]},
  {id:"gross", titel:"Bis 1000", tipp:"Zehner sind Zahl + ဆယ်: zwei-zehn ist zwanzig. Kommt noch ein Einer dazu, bekommt ဆယ် einen Punkt: ဆယ့်.", w:[
    ["ဆယ့်တစ်=hsä. tiʔ","elf"],["နှစ်ဆယ်=hnə hsä","zwanzig"],["ငါးဆယ်=nga: zä","fünfzig"],["တစ်ရာ=tə ya","hundert"],["တစ်ထောင်=tə htaun","tausend"]]}
]},
{id:"schrift2", titel:"Schrift: Weitere Konsonanten", typ:"z", lektionen:[
  {id:"t", titel:"တ ထ ဒ န", w:[
    ["တ=ta","ta","t ohne Hauch."],
    ["ထ=hta","hta","t mit Hauch, wie in „Tee“. Zwei Ringe übereinander."],
    ["ဒ=da","da"],
    ["န=na","na","Kreis mit einem Schwanz nach unten."]]},
  {id:"p", titel:"ပ ဖ ဗ ဘ မ", w:[
    ["ပ=pa","pa","p ohne Hauch. Oben offen."],
    ["ဖ=pha","pha","p mit Hauch, nicht f."],
    ["ဗ=ba","ba","Seltener, oft in Lehnwörtern."],
    ["ဘ=ba","ba","Der häufigere b-Buchstabe, wie in ဘာ (was)."],
    ["မ=ma","ma","Steht auch vor Verben und heißt dann „nicht“."]]},
  {id:"y", titel:"ယ ရ လ ဝ", w:[
    ["ယ=ya","ya","j wie in „ja“."],
    ["ရ=ya","ya","Klingt wie ယ, in manchen Lehnwörtern wie r."],
    ["လ=la","la"],
    ["ဝ=wa","wa","Ein voller Kreis."]]},
  {id:"th", titel:"သ ဟ အ", w:[
    ["သ=tha","tha","Wie englisch „thin“, mit leichtem t davor."],
    ["ဟ=ha","ha"],
    ["အ=a","a","Träger für Wörter, die mit einem Vokal anfangen."]]}
]},
{id:"fragen", titel:"Fragen stellen", lektionen:[
  {id:"was", titel:"Was, wo, wie viel?", tipp:"W-Fragen enden auf လဲ, Ja/Nein-Fragen auf လား.", w:[
    ["ဒါ=da|ဘာလဲ=ba lä:","Was ist das?"],
    ["ဘယ်မှာလဲ=bä hma lä:","Wo?"],
    ["ဘယ်လောက်လဲ=bä lauʔ lä:","Wie viel?"],
    ["ဟုတ်လား=houʔ la:","Wirklich?"]]},
  {id:"wer", titel:"Wer, wann, warum?", w:[
    ["ဘယ်သူလဲ=bə thu lä:","Wer?"],
    ["ဘယ်တော့လဲ=bä dɔ. lä:","Wann?","Für die Zukunft."],
    ["ဘာလို့လဲ=ba lo. lä:","Warum?"],
    ["အိမ်သာ=eyn dha","Toilette"],
    ["အိမ်သာ=eyn dha|ဘယ်မှာလဲ=bä hma lä:","Wo ist die Toilette?"]]}
]},
{id:"essen", titel:"Essen und Trinken", lektionen:[
  {id:"trinken", titel:"Etwas bestellen", tipp:"Sache + ပေးပါ heißt „Gib mir bitte …“. Damit kannst du alles bestellen.", w:[
    ["ရေ=ye","Wasser"],
    ["ကော်ဖီ=kɔ phi","Kaffee"],
    ["လက်ဖက်ရည်=lə phäʔ ye","Tee mit Milch"],
    ["ကော်ဖီ=kɔ phi|ပေးပါ=pe: ba","Einen Kaffee bitte"],
    ["ရေ=ye|ပေးပါ=pe: ba","Ein Wasser bitte"]]},
  {id:"speisen", titel:"Auf dem Teller", w:[
    ["ထမင်း=htə min:","Reis, Essen"],
    ["ခေါက်ဆွဲ=khauʔ hswä:","Nudeln"],
    ["ကြက်သား=kyäʔ tha:","Hühnerfleisch"],
    ["ငါး=nga:","Fisch","Gleiches Wort wie „fünf“."],
    ["ဟင်းသီးဟင်းရွက်=hin: dhi: hin: ywäʔ","Gemüse"]]},
  {id:"gegessen", titel:"Schon gegessen?", tipp:"„Schon gegessen?“ ist in Myanmar eine normale Begrüßung, keine Einladung.", w:[
    ["စားပြီးပြီလား=sa: pyi: byi la:","Schon gegessen?"],
    ["စားပြီးပြီ=sa: pyi: byi","Ja, schon gegessen"],
    ["ဗိုက်ဆာတယ်=baiʔ hsa dä","Ich habe Hunger"],
    ["စားလို့ကောင်းတယ်=sa: lo. kaun: dä","Es schmeckt gut"]]}
]},
{id:"schrift3", titel:"Schrift: Endungen und Mittelzeichen", typ:"z", lektionen:[
  {id:"stopp", titel:"Gestoppte Silben", tipp:"Das Zeichen ် nimmt einem Konsonanten sein „a“. Er schließt dann die Silbe und verändert oft auch den Vokal davor.", w:[
    ["ကက်=käʔ","käʔ","က် am Ende: äʔ."],
    ["ကတ်=kaʔ","kaʔ","တ် am Ende: aʔ. ပ် klingt genauso."],
    ["ကစ်=kiʔ","kiʔ","စ် am Ende: iʔ, wie in တစ် (eins)."],
    ["ကောက်=kauʔ","kauʔ","Wie in နောက် (nach, später)."]]},
  {id:"nasal", titel:"Nasale Silben", tipp:"န်, မ် und င် am Ende klingen durch die Nase, ähnlich wie im französischen „bon“.", w:[
    ["ကန်=kan","kan","န် am Ende. မ် klingt genauso."],
    ["ကင်=kin","kin","င် am Ende wird zu „in“."],
    ["ကောင်=kaun","kaun","Wie in ကောင်း (gut)."],
    ["ကုန်=koun","koun"]]},
  {id:"mittel", titel:"ျ ြ ွ ှ", tipp:"Diese vier Zeichen hängen sich an einen Konsonanten an. ကျ und ကြ klingen heute gleich.", w:[
    ["ကျ=kya","kya","ျ rechts: etwa „tja“."],
    ["မြ=mya","mya","ြ umrahmt den Buchstaben."],
    ["ကွ=kwa","kwa","ွ unten: w."],
    ["မှ=hma","hma","ှ unten: gehauchtes m."],
    ["ရှ=sha","sha","ရ mit ှ wird zu „scha“."]]},
  {id:"lesen", titel:"Echte Wörter lesen", tipp:"Jetzt kennst du alle Teile. Lies jedes Wort erst laut, bevor du antwortest.", w:[
    ["လာ=la","la","Bedeutet: kommen."],
    ["ရွာ=ywa","ywa","Bedeutet: Dorf."],
    ["မီး=mi:","mi:","Bedeutet: Feuer, Licht."],
    ["နေ=ne","ne","Bedeutet: Sonne, wohnen."],
    ["ကြောင်=kyaun","kyaun","Bedeutet: Katze."]]}
]},
{id:"satz", titel:"Eigene Sätze", lektionen:[
  {id:"verben", titel:"Verben", tipp:"Das Verb steht immer am Ende, dahinter တယ် für Gegenwart und Vergangenheit. Wer gemeint ist, lässt man oft weg.", w:[
    ["စားတယ်=sa: dä","essen"],
    ["သောက်တယ်=thauʔ tä","trinken"],
    ["သွားတယ်=thwa: dä","gehen"],
    ["ထမင်း=htə min:|စားတယ်=sa: dä","Ich esse Reis"],
    ["ရေ=ye|သောက်တယ်=thauʔ tä","Ich trinke Wasser"]]},
  {id:"moegen", titel:"Mögen und möchten", tipp:"Verneint wird mit မ … ဘူး rund um das Verb.", w:[
    ["ကြိုက်တယ်=kyaiʔ tä","mögen"],
    ["မကြိုက်ဘူး=mə kyaiʔ phu:","nicht mögen"],
    ["ကော်ဖီ=kɔ phi|ကြိုက်တယ်=kyaiʔ tä","Ich mag Kaffee"],
    ["ငါး=nga:|မကြိုက်ဘူး=mə kyaiʔ phu:","Ich mag keinen Fisch"],
    ["ရေ=ye|လိုချင်တယ်=lo gyin dä","Ich möchte Wasser"]]},
  {id:"wissen", titel:"Wissen und verstehen", w:[
    ["သိတယ်=thi. dä","Ich weiß"],
    ["မသိဘူး=mə thi. bu:","Ich weiß nicht"],
    ["နားလည်တယ်=na: lä dä","Ich verstehe"],
    ["နားမလည်ဘူး=na: mə lä bu:","Ich verstehe nicht"]]}
]},
{id:"hilfe", titel:"Durchkommen", lektionen:[
  {id:"langsam", titel:"Bitte langsam", w:[
    ["ဖြည်းဖြည်း=phye: bye:|ပြောပါ=pyɔ: ba","Sprich bitte langsam"],
    ["ထပ်ပြောပါ=htaʔ pyɔ: ba","Sag es bitte noch einmal"],
    ["ခဏ=khə na.|စောင့်ပါ=saun. ba","Warte bitte kurz"],
    ["ကူညီပါ=ku nyi ba","Hilf mir bitte"]]},
  {id:"sprachen", titel:"Sprachen", tipp:"Name der Sprache + လို heißt „auf …“. တတ် hinter dem Verb heißt „können“, weil man es gelernt hat.", w:[
    ["အင်္ဂလိပ်လို=in: gə leyʔ lo","auf Englisch"],
    ["မြန်မာလို=myan ma lo","auf Burmesisch"],
    ["အင်္ဂလိပ်လို=in: gə leyʔ lo|ပြောတတ်လား=pyɔ: daʔ la:","Sprichst du Englisch?"],
    ["မြန်မာလို=myan ma lo|နည်းနည်း=nä: nä:|ပြောတတ်တယ်=pyɔ: daʔ tä","Ich spreche ein bisschen Burmesisch"]]},
  {id:"notfall", titel:"Im Notfall", w:[
    ["ဆရာဝန်=hsə ya wun","Arzt, Ärztin"],
    ["ဆေးရုံ=hse: youn","Krankenhaus"],
    ["ရဲ=yä:","Polizei"],
    ["ဆေးရုံ=hse: youn|ဘယ်မှာလဲ=bä hma lä:","Wo ist das Krankenhaus?"]]}
]},
{id:"markt", titel:"Auf dem Markt", lektionen:[
  {id:"preis", titel:"Nach dem Preis fragen", w:[
    ["ဈေး=ze:","Markt, Preis"],
    ["ပိုက်ဆံ=paiʔ hsan","Geld"],
    ["ကျပ်=kyaʔ","Kyat (Währung)"],
    ["ဒါ=da|ဘယ်လောက်လဲ=bä lauʔ lä:","Wie viel kostet das?"],
    ["ငါးရာ=nga: ya|ကျပ်=kyaʔ","500 Kyat"]]},
  {id:"handeln", titel:"Handeln", w:[
    ["ဈေးကြီးတယ်=ze: kyi: dä","Das ist teuer"],
    ["ဈေး=ze:|လျှော့ပေးပါ=shɔ. pe: ba","Mach es bitte günstiger"],
    ["ဒါ=da|ယူမယ်=yu mä","Das nehme ich"],
    ["မယူဘူး=mə yu bu:","Ich nehme es nicht"]]}
]},
{id:"zeit", titel:"Zeit und Tage", lektionen:[
  {id:"heute", titel:"Heute und morgen", tipp:"Zeitwörter stehen am Satzanfang. မယ် statt တယ် am Verb macht daraus Zukunft.", w:[
    ["ဒီနေ့=di ne.","heute"],
    ["မနက်ဖြန်=mə näʔ phyan","morgen"],
    ["မနေ့က=mə ne. ga.","gestern"],
    ["အခု=ə khu.","jetzt"],
    ["မနက်ဖြန်=mə näʔ phyan|သွားမယ်=thwa: mä","Morgen gehe ich"]]},
  {id:"uhr", titel:"Uhrzeit", tipp:"Uhrzeit ist Zahl + နာရီ. ခုနစ် wird davor zu „khun nə“ verkürzt.", w:[
    ["ဘယ်နှစ်နာရီလဲ=bä hnə na yi lä:","Wie viel Uhr ist es?"],
    ["ခုနစ်နာရီ=khun nə na yi","sieben Uhr"],
    ["ရှစ်နာရီ=shiʔ na yi","acht Uhr"],
    ["မနက်=mə näʔ","Morgen, Vormittag"],
    ["ည=nya.","Nacht"]]},
  {id:"tage1", titel:"Montag bis Donnerstag", w:[
    ["တနင်္လာ=tə nin: la","Montag"],["အင်္ဂါ=in ga","Dienstag"],["ဗုဒ္ဓဟူး=bouʔ də hu:","Mittwoch"],["ကြာသပတေး=kya dhə pə de:","Donnerstag"]]},
  {id:"tage2", titel:"Freitag bis Sonntag", w:[
    ["သောကြာ=thauʔ kya","Freitag"],["စနေ=sə ne","Samstag"],["တနင်္ဂနွေ=tə nin: gə nwe","Sonntag"]]}
]},
{id:"familie", titel:"Familie", lektionen:[
  {id:"eltern", titel:"Eltern und Geschwister", tipp:"Fremde spricht man höflich wie Familie an: Männer mit ကို oder ဦး, Frauen mit မ oder ဒေါ် vor dem Namen.", w:[
    ["အမေ=ə me","Mutter"],["အဖေ=ə phe","Vater"],["အစ်ကို=ə ko","älterer Bruder"],["အစ်မ=ə ma.","ältere Schwester"]]},
  {id:"kinder", titel:"Kinder und Freunde", w:[
    ["သား=tha:","Sohn"],["သမီး=thə mi:","Tochter"],["သူငယ်ချင်း=thə ngä gyin:","Freund, Freundin"],["မိသားစု=mi. dha: zu.","Familie"]]},
  {id:"haben", titel:"Ich habe …", tipp:"ရှိတယ် heißt „es gibt“ und zugleich „haben“.", w:[
    ["ရှိတယ်=shi. dä","es gibt, haben"],
    ["မရှိဘူး=mə shi. bu:","es gibt nicht, nicht haben"],
    ["အစ်မ=ə ma.|ရှိတယ်=shi. dä","Ich habe eine ältere Schwester"],
    ["ပိုက်ဆံ=paiʔ hsan|မရှိဘူး=mə shi. bu:","Ich habe kein Geld"]]}
]},
{id:"weg", titel:"Unterwegs", lektionen:[
  {id:"orte", titel:"Orte", w:[
    ["အိမ်=eyn","Haus, Zuhause"],["ဘူတာ=bu da","Bahnhof"],["လေဆိပ်=le zeyʔ","Flughafen"],["ဟိုတယ်=ho tä","Hotel"],["မြို့=myo.","Stadt"]]},
  {id:"richtung", titel:"Links, rechts, hier", w:[
    ["ဘယ်ဘက်=bä bäʔ","links"],["ညာဘက်=nya bäʔ","rechts"],["ဒီမှာ=di hma","hier"],["ဟိုမှာ=ho hma","dort"]]},
  {id:"fahren", titel:"Hinkommen", tipp:"ကို hinter einem Ort zeigt das Ziel an, gesprochen „ko“ oder „go“.", w:[
    ["ကား=ka:","Auto"],
    ["ဘတ်စ်ကား=baʔ sə ka:","Bus"],
    ["ဟိုတယ်=ho tä|ဘယ်မှာလဲ=bä hma lä:","Wo ist das Hotel?"],
    ["လေဆိပ်ကို=le zeyʔ ko|သွားမယ်=thwa: mä","Ich fahre zum Flughafen"]]}
]}
];

/* Dialoge aus gelernten Sätzen. Freigeschaltet, sobald das Thema unter "nach" geschafft ist.
   Zeile: [wer, burmesisch=umschrift|..., deutsch, falsche Antworten?] mit wer = "a" (Gegenüber) oder "ich". */
const DIALOGE = [
{id:"d-treffen", titel:"Zum ersten Mal treffen", nach:"ich", ort:"Du lernst Aung kennen.", z:[
  ["a","မင်္ဂလာပါ=min: gə la ba","Hallo"],
  ["ich","မင်္ဂလာပါ=min: gə la ba","Hallo",["သွားတော့မယ်=thwa: dɔ. mä","တောင်းပန်ပါတယ်=taun: ban ba dä"]],
  ["a","နေကောင်းလား=ne kaun: la:","Geht es dir gut?"],
  ["ich","နေကောင်းပါတယ်=ne kaun: ba dä","Mir geht es gut",["မဟုတ်ဘူး=mə houʔ phu:","ရပါတယ်=ya. ba dä"]],
  ["a","ကျွန်တော့်=kyə nɔ.|နာမည်=na mä|အောင်=aun|ပါ=ba","Ich heiße Aung"],
  ["ich","တွေ့ရတာ=twe. ya. da|ဝမ်းသာပါတယ်=wun: tha ba dä","Freut mich, dich zu treffen",["ကျေးဇူးတင်ပါတယ်=kye: zu: tin ba dä","နောက်မှ=nauʔ hma.|တွေ့မယ်=twe. mä"]],
  ["a","နောက်မှ=nauʔ hma.|တွေ့မယ်=twe. mä","Bis später"],
  ["ich","သွားတော့မယ်=thwa: dɔ. mä","Ich gehe jetzt (Tschüss)",["နေကောင်းလား=ne kaun: la:","ဟုတ်ကဲ့=houʔ kä."]]]},
{id:"d-teehaus", titel:"Im Teehaus", nach:"essen", ort:"Du setzt dich in ein Teehaus in Yangon.", z:[
  ["a","စားပြီးပြီလား=sa: pyi: byi la:","Schon gegessen?"],
  ["ich","ဗိုက်ဆာတယ်=baiʔ hsa dä","Ich habe Hunger",["စားပြီးပြီ=sa: pyi: byi","ဟုတ်လား=houʔ la:"]],
  ["ich","ကော်ဖီ=kɔ phi|ပေးပါ=pe: ba","Einen Kaffee bitte",["ရေ=ye|ပေးပါ=pe: ba","အိမ်သာ=eyn dha|ဘယ်မှာလဲ=bä hma lä:"]],
  ["a","ဟုတ်ကဲ့=houʔ kä.","Ja (höflich)"],
  ["ich","စားလို့ကောင်းတယ်=sa: lo. kaun: dä","Es schmeckt gut",["ဗိုက်ဆာတယ်=baiʔ hsa dä","မဟုတ်ဘူး=mə houʔ phu:"]],
  ["a","ကျေးဇူးတင်ပါတယ်=kye: zu: tin ba dä","Danke"],
  ["ich","ဘယ်လောက်လဲ=bä lauʔ lä:","Wie viel?",["ဘယ်သူလဲ=bə thu lä:","ဘယ်မှာလဲ=bä hma lä:"]]]},
{id:"d-markt", titel:"Auf dem Markt handeln", nach:"markt", ort:"Am Stand gefällt dir etwas.", z:[
  ["ich","ဒါ=da|ဘယ်လောက်လဲ=bä lauʔ lä:","Wie viel kostet das?",["ဒါ=da|ဘာလဲ=ba lä:","ဘယ်မှာလဲ=bä hma lä:"]],
  ["a","တစ်ထောင်=tə htaun|ကျပ်=kyaʔ","1000 Kyat"],
  ["ich","ဈေးကြီးတယ်=ze: kyi: dä","Das ist teuer",["စားလို့ကောင်းတယ်=sa: lo. kaun: dä","ဒါ=da|ယူမယ်=yu mä"]],
  ["ich","ဈေး=ze:|လျှော့ပေးပါ=shɔ. pe: ba","Mach es bitte günstiger",["ထပ်ပြောပါ=htaʔ pyɔ: ba","ကူညီပါ=ku nyi ba"]],
  ["a","ငါးရာ=nga: ya|ကျပ်=kyaʔ","500 Kyat"],
  ["ich","ဒါ=da|ယူမယ်=yu mä","Das nehme ich",["မယူဘူး=mə yu bu:","မသိဘူး=mə thi. bu:"]],
  ["a","ကျေးဇူးတင်ပါတယ်=kye: zu: tin ba dä","Danke"]]},
{id:"d-weg", titel:"Nach dem Weg fragen", nach:"weg", ort:"Du suchst dein Hotel und sprichst jemanden an.", z:[
  ["ich","ဟိုတယ်=ho tä|ဘယ်မှာလဲ=bä hma lä:","Wo ist das Hotel?",["လေဆိပ်ကို=le zeyʔ ko|သွားမယ်=thwa: mä","ဘယ်နှစ်နာရီလဲ=bä hnə na yi lä:"]],
  ["a","ဘယ်ဘက်=bä bäʔ","Links"],
  ["ich","နားမလည်ဘူး=na: mə lä bu:","Ich verstehe nicht",["နားလည်တယ်=na: lä dä","မယူဘူး=mə yu bu:"]],
  ["ich","ဖြည်းဖြည်း=phye: bye:|ပြောပါ=pyɔ: ba","Sprich bitte langsam",["ခဏ=khə na.|စောင့်ပါ=saun. ba","ကူညီပါ=ku nyi ba"]],
  ["a","ဘယ်ဘက်=bä bäʔ","Links"],
  ["ich","နားလည်တယ်=na: lä dä","Ich verstehe",["မသိဘူး=mə thi. bu:","မရှိဘူး=mə shi. bu:"]],
  ["ich","ကျေးဇူးတင်ပါတယ်=kye: zu: tin ba dä","Danke",["တောင်းပန်ပါတယ်=taun: ban ba dä","ဟုတ်လား=houʔ la:"]]]}
];
if (typeof module !== "undefined") module.exports = { KURS, DIALOGE };

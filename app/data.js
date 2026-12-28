/* Kursinhalt. Reines Datenformat, damit Korrekturen leicht sind.
   Eintrag: [burmesisch=umschrift|burmesisch=umschrift, deutsch, notiz?]
   Mehrere Teile mit | ergeben zusätzlich eine Satzbau-Übung.
   typ "z" = Schriftzeichen (Deutsch = Laut), sonst Wörter und Sätze.
   Themen mit typ "z" oder spur "abc" gehören zur Spur Alphabet, alle anderen zu Wörter und Sätze. */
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
{id:"schrift1", titel:"Alphabet: Die ersten Zeichen", typ:"z", lektionen:[
  {id:"k", titel:"က ခ ဂ င", tipp:"Jeder Konsonant bringt von sich aus ein kurzes „a“ mit. က liest man also „ka.“, nicht „k“. Der Punkt in der Umschrift heißt: kurz und mit knarrender Stimme abgebrochen. Dein Buch schreibt dafür ka'. Ein h nach k oder p heißt: mit Hauch gesprochen. Beim t schreibt man das h davor (hta), weil th schon für den Laut in „thin“ steht.", w:[
    ["က=ka.","ka.","Zwei Bögen nebeneinander, k ohne Hauch."],
    ["ခ=kha.","kha.","k mit Hauch, wie in „Kanne“."],
    ["ဂ=ga.","ga.","Ein Bogen, unten offen."],
    ["င=nga.","nga.","ng wie in „singen“, aber am Anfang. Rechts offen."]]},
  {id:"s", titel:"စ ဆ ဇ ည", w:[
    ["စ=sa.","sa.","Scharfes s."],
    ["ဆ=hsa.","hsa.","Scharfes s mit Hauch."],
    ["ဇ=za.","za.","Weiches, summendes s wie in „Sonne“."],
    ["ည=nya.","nya.","Wie „nj“ in „Anja“."]]},
  {id:"v1", titel:"Vokale: a, i, u", tipp:"Vokale stehen als Zeichen um den Konsonanten herum. Hier üben wir sie alle an က.", w:[
    ["ကာ=ka","ka (lang)","ာ rechts: langes a."],
    ["ကိ=ki.","ki. (kurz)","Kreis oben: kurzes i."],
    ["ကီ=ki","ki (lang)","Kreis mit Punkt oben: langes i."],
    ["ကု=ku.","ku. (kurz)","Ein Strich unten: kurzes u."],
    ["ကူ=ku","ku (lang)","Zwei Striche unten: langes u."]]},
  {id:"v2", titel:"Vokale: e, ä, o", tipp:"Achtung: ေ steht vor dem Konsonanten, wird aber danach gesprochen. ä: und ɔ: haben von Haus aus den hohen Ton, deshalb der Doppelpunkt.", w:[
    ["ကေ=ke","ke","ေ links: geschlossenes e wie in „Reh“."],
    ["ကဲ=kä:","kä:","Haken oben: offenes ä wie in „Bär“."],
    ["ကော=kɔ:","kɔ:","ေ und ာ zusammen: offenes o wie in „Sonne“."],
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
{id:"schrift2", titel:"Alphabet: Weitere Buchstaben", typ:"z", lektionen:[
  {id:"t", titel:"တ ထ ဒ န", w:[
    ["တ=ta.","ta.","t ohne Hauch."],
    ["ထ=hta.","hta.","t mit Hauch, wie in „Tee“. Zwei Ringe übereinander."],
    ["ဒ=da.","da."],
    ["န=na.","na.","Kreis mit einem Schwanz nach unten."]]},
  {id:"p", titel:"ပ ဖ ဗ ဘ မ", w:[
    ["ပ=pa.","pa.","p ohne Hauch. Oben offen."],
    ["ဖ=pha.","pha.","p mit Hauch, nicht f."],
    ["ဗ=ba.","ba.","Seltener, oft in Lehnwörtern."],
    ["ဘ=ba.","ba.","Der häufigere b-Buchstabe, wie in ဘာ (was)."],
    ["မ=ma.","ma.","Steht auch vor Verben und heißt dann „nicht“."]]},
  {id:"y", titel:"ယ ရ လ ဝ", w:[
    ["ယ=ya.","ya.","j wie in „ja“."],
    ["ရ=ya.","ya.","Klingt wie ယ, in manchen Lehnwörtern wie r."],
    ["လ=la.","la."],
    ["ဝ=wa.","wa.","Ein voller Kreis."]]},
  {id:"th", titel:"သ ဟ အ", w:[
    ["သ=tha.","tha.","Wie englisch „thin“, mit leichtem t davor."],
    ["ဟ=ha.","ha."],
    ["အ=a.","a.","Träger für Wörter, die mit einem Vokal anfangen."]]}
]},
{id:"laute", titel:"Leicht zu verwechseln", typ:"z", lektionen:[
  {id:"l-s", titel:"s, gehauchtes s, sch und th", tipp:"Lass dich von Umschriften nicht täuschen: ဆ steht in Büchern als hsa oder sha, ist aber kein „sch“. Es ist ein scharfes s mit Hauch. Das echte „sch“ schreibt man ရှ. သ ist wie im englischen „thin“. Viele Burmesen sprechen စ und ဆ heute fast gleich, dich versteht man also auch ohne Hauch.", w:[
    ["စာ=sa","sa","Scharfes s ohne Hauch. Bedeutet: Text, Brief."],
    ["ဆာ=hsa","hsa","Scharfes s, danach hörst du Luft. Bedeutet: hungrig sein."],
    ["ရှာ=sha","sha","Hier ist es wirklich ein „sch“. Bedeutet: suchen."],
    ["သာ=tha","tha","Zunge an die Zähne, wie „thin“. Bedeutet: angenehm."]]},
  {id:"l-s2", titel:"Dasselbe mit hohem Ton", tipp:"Vier Alltagswörter, die sich nur im ersten Laut unterscheiden. Halte die Hand vor den Mund: Bei ဆား spürst du Luft, bei စား kaum.", w:[
    ["စား=sa:","sa: (essen)"],
    ["ဆား=hsa:","hsa: (Salz)"],
    ["ရှား=sha:","sha: (selten)"],
    ["သား=tha:","tha: (Sohn)"]]},
  {id:"l-kt", titel:"k und t, mit und ohne Hauch", tipp:"Im Deutschen hauchen wir k und t am Wortanfang immer. Für က und တ musst du den Hauch weglassen, so wie im französischen „café“. th in Büchern meint bei ထ ein gehauchtes t, nicht das englische th. Diese App schreibt deshalb hta.", w:[
    ["ကား=ka:","ka: (Auto)","Ohne Hauch."],
    ["ခါး=kha:","kha: (bitter)","Mit Hauch, wie das deutsche k in „kam“."],
    ["တား=ta:","ta: (aufhalten)","Ohne Hauch."],
    ["ထား=hta:","hta: (hinstellen)","Mit Hauch, wie das deutsche t in „Tal“."]]},
  {id:"l-p", titel:"p, gehauchtes p und b", tipp:"ph ist kein f. ဖ ist das p, das du aus „Paar“ kennst. ပ klingt für deutsche Ohren fast wie b, ist aber stimmlos.", w:[
    ["ပါး=pa:","pa: (Wange)","Ohne Hauch."],
    ["ဖား=pha:","pha: (Frosch)","Mit Hauch, kein f."],
    ["ဘား=ba:","ba: (Bar)","Stimmhaftes b."],
    ["မား=ma:","ma: (hoch aufragend)"]]},
  {id:"l-n", titel:"n, ng, nj und m", tipp:"ng steht im Burmesischen auch am Wortanfang. Sag „singen“ langsam und lass „si“ weg, dann hast du ငါ.", w:[
    ["နာ=na","na","Bedeutet: schmerzen."],
    ["ငါ=nga","nga","Bedeutet: ich, unter engen Freunden."],
    ["ညာ=nya","nya","Bedeutet: rechts."],
    ["မာ=ma","ma","Bedeutet: hart."]]},
  {id:"l-ky", titel:"tj, tsch, dsch und sch", tipp:"ky liest man nicht „kü“, sondern etwa „tj“ wie in „tja“. gy ist „dsch“. Die Währung Kyat klingt deshalb wie „tjaʔ“.", w:[
    ["ကြား=kya:","kya: (hören)"],
    ["ခြား=cha:","cha: (trennen)","Wie ကြား, aber mit Hauch."],
    ["ဂျာ=gya","gya","Wie in ဂျာမနီ."],
    ["ရှာ=sha","sha","Bedeutet: suchen."]]}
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
{id:"schrift3", titel:"Alphabet: Endungen und Zusatzzeichen", typ:"z", lektionen:[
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
  {id:"stopp2", titel:"Gestoppte Silben, Teil 2", tipp:"Steht vor dem Endzeichen noch ein Vokal, entstehen neue Laute. Welcher Buchstabe am Ende steht, hört man nicht, man merkt ihn sich beim Lesen.", w:[
    ["ကိတ်=keyʔ","keyʔ","Kreis oben und တ် am Ende."],
    ["ကုတ်=kouʔ","kouʔ","Strich unten und တ် am Ende."],
    ["ကိုက်=kaiʔ","kaiʔ","Kreis oben, Strich unten und က် am Ende."],
    ["ကွတ်=kuʔ","kuʔ","Der kleine Kreis unten wird hier zum u."]]},
  {id:"nasal2", titel:"Nasale Silben, Teil 2", tipp:"Ein einzelner Punkt oben ersetzt das nasale Endzeichen: ကံ klingt genau wie ကန်.", w:[
    ["ကံ=kan","kan","Punkt oben. Bedeutet: Schicksal, Glück."],
    ["ကိန်=keyn","keyn","Kreis oben und န် am Ende."],
    ["ကိုင်=kain","kain","Bedeutet: festhalten."],
    ["ကွန်=kun","kun","Der kleine Kreis unten wird hier zum u."]]},
  {id:"v3", titel:"Derselbe Vokal, anderer Ton", tipp:"ä und ɔ haben eigene Zeichen für den tiefen Ton. Der Punkt ့ unten macht jede Silbe kurz und knarrend. ည် am Ende liest man je nach Wort i, e oder ä, zum Beispiel in နာမည်.", w:[
    ["ကယ်=kä","kä","Tiefer Ton, mit ယ် geschrieben."],
    ["ကဲ့=kä.","kä.","Mit Punkt unten."],
    ["ကော်=kɔ","kɔ","Tiefer Ton, mit Haken oben."],
    ["ကော့=kɔ.","kɔ.","Mit Punkt unten."],
    ["ကို့=ko.","ko.","Mit Punkt unten."]]},
  {id:"aa", titel:"Das hohe ါ", tipp:"An schmalen Buchstaben wie ခ, ဂ, ဒ, ပ und ဝ schreibt man das lange a hoch: ါ statt ာ. Sonst sähe ဝ mit ာ aus wie တ. Der Laut bleibt gleich.", w:[
    ["ခါ=kha","kha"],["ဂါ=ga","ga"],["ဒါ=da","da","Bedeutet: das hier."],["ဝါ=wa","wa","Bedeutet auch: gelb sein."]]},
  {id:"mittel", titel:"ျ ြ ွ ှ", tipp:"Diese vier Zeichen hängen sich an einen Konsonanten an. ကျ und ကြ klingen heute gleich.", w:[
    ["ကျ=kya.","kya.","ျ rechts: etwa „tja“."],
    ["မြ=mya.","mya.","ြ umrahmt den Buchstaben."],
    ["ကွ=kwa.","kwa.","ွ unten: w."],
    ["မှ=hma.","hma.","ှ unten: gehauchtes m."],
    ["ရှ=sha.","sha.","ရ mit ှ wird zu „scha“."]]},
  {id:"mittel2", titel:"Laute mit ျ und ြ", tipp:"Mit ျ oder ြ wird aus dem k-Laut ein „tj“, mit Hauch ein „tsch“, stimmhaft ein „dsch“ wie in „Dschungel“. Nach p und m bleibt es ein kurzes j.", w:[
    ["ချ=cha.","cha.","Etwa „tscha“. Dein Buch schreibt cha'."],
    ["ဂျ=gya.","gya.","Etwa „dscha“. Dein Buch schreibt ja'."],
    ["ပျ=pya.","pya."],
    ["ဖြ=phya.","phya."],
    ["ဗျ=bya.","bya."]]},
  {id:"hauch", titel:"Der Hauch ှ", tipp:"ှ setzt einen Hauch vor den Laut. Man atmet kurz durch die Nase aus, bevor der Buchstabe klingt. Aus လျှ und ရှ wird „scha“.", w:[
    ["နှ=hna.","hna."],
    ["လှ=hla.","hla.","Bedeutet: schön."],
    ["ငှ=hnga.","hnga."],
    ["လျှ=sha.","sha.","Klingt wie ရှ."]]},
  {id:"lesen", titel:"Echte Wörter lesen", tipp:"Jetzt kennst du alle Teile. Lies jedes Wort erst laut, bevor du antwortest.", w:[
    ["လာ=la","la","Bedeutet: kommen."],
    ["ရွာ=ywa","ywa","Bedeutet: Dorf."],
    ["မီး=mi:","mi:","Bedeutet: Feuer, Licht."],
    ["နေ=ne","ne","Bedeutet: Sonne, wohnen."],
    ["ကြောင်=kyaun","kyaun","Bedeutet: Katze."]]}
]},
{id:"schrift4", titel:"Alphabet: Seltene und besondere Zeichen", typ:"z", lektionen:[
  {id:"selten1", titel:"ဓ ဃ ဈ ဉ", tipp:"Diese Buchstaben klingen genau wie andere, die du schon kennst. Sie stehen vor allem in Wörtern aus dem Pali, der Sprache der buddhistischen Schriften.", w:[
    ["ဓ=da.","da.","Klingt wie ဒ. Von den seltenen Zeichen das häufigste."],
    ["ဃ=ga.","ga.","Klingt wie ဂ."],
    ["ဈ=za.","za.","Klingt wie ဇ. Steht in ဈေး, Markt und Preis."],
    ["ဉ=nya.","nya.","Kleine Form von ည."]]},
  {id:"selten2", titel:"ဋ ဌ ဍ ဎ ဏ ဠ", tipp:"Die seltensten Buchstaben. Es reicht, wenn du sie wiedererkennst.", w:[
    ["ဋ=ta.","ta.","Klingt wie တ."],
    ["ဌ=hta.","hta.","Klingt wie ထ. Steht in ဌာန, Behörde."],
    ["ဍ=da.","da.","Klingt wie ဒ."],
    ["ဎ=da.","da.","Klingt wie ဒ, fast nie zu sehen."],
    ["ဏ=na.","na.","Klingt wie န."],
    ["ဠ=la.","la.","Klingt wie လ."]]},
  {id:"eigen1", titel:"ဣ ဤ ဥ ဦ", tipp:"Manche Wörter beginnen mit einem eigenen Vokalzeichen statt mit အ. ဥ sieht dem Buchstaben ဉ zum Verwechseln ähnlich.", w:[
    ["ဣ=i.","i."],["ဤ=i","i","Bedeutet in der Schriftsprache: dieser."],["ဥ=u.","u.","Bedeutet: Ei."],["ဦ=u","u","Mit း wird daraus ဦး, die Anrede für ältere Männer."]]},
  {id:"eigen2", titel:"ဧ ဩ ဪ", w:[
    ["ဧ=e","e","Steht in ဧရာဝတီ, dem Fluss Irrawaddy."],["ဩ=ɔ:","ɔ:"],["ဪ=ɔ","ɔ","Als Ausruf: Ach so!"]]},
  {id:"kurz", titel:"Kurzzeichen", typ:"w", tipp:"Vier Zeichen stehen für ganze Wörter. Du siehst sie in Zeitungen, auf Schildern und in Formularen, im Gespräch nicht. ၊ ist das Komma, ။ steht am Satzende.", w:[
    ["၏=i.","von (Besitz)","Steht auch am Ende eines Satzes."],
    ["၌=hnaiʔ","in, an (Ort)"],
    ["၍=ywe.","und dann, weil"],
    ["၎င်း=lə gaun:","das Genannte","Langform: လည်းကောင်း."]]},
  {id:"stapel", titel:"Gestapelte Buchstaben", typ:"w", tipp:"In Wörtern aus dem Pali steht ein Buchstabe manchmal unter dem anderen. Der obere schließt die Silbe, der untere beginnt die nächste. Ein kleines င် ganz oben heißt „in“, wie in မင်္ဂလာပါ.", w:[
    ["အက္ခရာ=äʔ khə ya","Buchstabe","က über ခ."],
    ["သတ္တိ=thaʔ ti.","Mut","တ über တ."],
    ["ဒုက္ခ=douʔ kha.","Leid, Mühe","က über ခ."],
    ["တက္ကသိုလ်=täʔ kə tho","Universität","က über က."],
    ["အင်္ဂလိပ်=in: gə leyʔ","englisch","Das kleine င် steht über ဂ."]]}
]},
{id:"schrift5", titel:"Buchstabieren: So heißen die Zeichen", spur:"abc", lektionen:[
  {id:"name1", titel:"Buchstabennamen 1", tipp:"Viele Buchstaben klingen gleich. Deshalb hat jeder einen Namen, der sein Aussehen beschreibt. Den brauchst du, um deinen Namen oder eine Adresse zu buchstabieren. ကြီး heißt groß, ငယ် heißt klein. င, မ, လ, ဝ, သ, ဟ und အ heißen einfach so, wie sie klingen.", w:[
    ["ကကြီး=ka. gyi:","ka, „das große“"],
    ["ခခွေး=kha. gwe:","kha, „das gekrümmte“"],
    ["ဂငယ်=ga. ngä","ga, „das kleine“"],
    ["စလုံး=sa. loun:","sa, „das runde“"],
    ["ဆလိမ်=hsa. leyn","hsa, „das gedrehte“"]]},
  {id:"name2", titel:"Buchstabennamen 2", w:[
    ["ဇကွဲ=za. gwä:","za, „das gespaltene“"],
    ["ညကြီး=nya. gyi:","nya, „das große“"],
    ["တဝမ်းပူ=ta. wun: bu","ta, „mit dickem Bauch“"],
    ["ထဆင်ထူး=hta. hsin du:","hta, „die Elefantenfessel“"],
    ["ဒထွေး=da. dwe:","da, „das kleine“"]]},
  {id:"name3", titel:"Buchstabennamen 3", w:[
    ["နငယ်=na. ngä","na, „das kleine“"],
    ["ပစောက်=pa. zauʔ","pa, „das tiefe“"],
    ["ဖဦးထုပ်=pha. ouʔ htouʔ","pha, „mit Hut“"],
    ["ဗထက်ခြိုက်=ba. däʔ chaiʔ","ba, „oben eingekerbt“"],
    ["ဘကုန်း=ba. goun:","ba, „das bucklige“"]]},
  {id:"name4", titel:"Buchstabennamen 4", w:[
    ["ယပက်လက်=ya. päʔ läʔ","ya, „auf dem Rücken“"],
    ["ရကောက်=ya. gauʔ","ya, „das krumme“"],
    ["ဓအောက်ခြိုက်=da. auʔ chaiʔ","da, „unten eingekerbt“"],
    ["ဃကြီး=ga. gyi:","ga, „das große“"],
    ["ဈမျဉ်းဆွဲ=za. myin: zwä:","za, „mit Strich“"]]},
  {id:"name5", titel:"Buchstabennamen 5", tipp:"Die Namen der ganz seltenen Buchstaben. Die brauchst du nur beim Buchstabieren von Pali-Wörtern.", w:[
    ["ဋသန်လျင်းချိတ်=ta. tə lin: gyeyʔ","ta, „der Sänftenhaken“"],
    ["ဌဝမ်းဘဲ=hta. wun: bä:","hta, „der Entenbauch“"],
    ["ဍရင်ကောက်=da. yin gauʔ","da, „mit krummer Brust“"],
    ["ဎရေမှုတ်=da. ye hmouʔ","da, „der Wasserschöpfer“"],
    ["ဏကြီး=na. gyi:","na, „das große“"],
    ["ဠကြီး=la. gyi:","la, „das große“"]]},
  {id:"zname1", titel:"Namen der Vokalzeichen", tipp:"Auch die Zusatzzeichen haben Namen. Wer buchstabiert, nennt erst den Buchstaben, dann die Zeichen.", w:[
    ["ရေးချ=ye: cha.","Strich rechts: a","Das ာ in ကာ."],
    ["လုံးကြီးတင်=loun: gyi: tin","Kreis oben: kurzes i","Wie in ကိ."],
    ["လုံးကြီးတင်ဆန်ခတ်=loun: gyi: tin hsan khaʔ","Kreis mit Punkt: langes i","Wie in ကီ."],
    ["တစ်ချောင်းငင်=tə chaun: ngin","ein Strich unten: kurzes u","Wie in ကု."],
    ["နှစ်ချောင်းငင်=hnə chaun: ngin","zwei Striche unten: langes u","Wie in ကူ."]]},
  {id:"zname2", titel:"Namen der Ton- und Endzeichen", w:[
    ["သဝေထိုး=thə we hto:","Zeichen links: e","Wie in ကေ."],
    ["နောက်ပစ်=nauʔ pyiʔ","Haken oben: ä","Wie in ကဲ."],
    ["အသတ်=ə thaʔ","Endzeichen, nimmt das a weg","Wie in ကတ်. Wörtlich: das Töten."],
    ["အောက်ကမြင့်=auʔ ka. myin.","Punkt unten: knarrender Ton","Wie in ကို့."],
    ["ဝစ္စပေါက်=wiʔ sə pauʔ","zwei Punkte rechts: hoher Ton","Wie in ကား."]]},
  {id:"zname3", titel:"Namen der übrigen Zeichen", w:[
    ["သေးသေးတင်=the: the: tin","Punkt oben: nasal","Wie in ကံ."],
    ["ကင်းစီး=kin: zi:","kleines Zeichen obendrauf: in","Wie in မင်္ဂလာပါ."],
    ["ယပင့်=ya. pin.","Haken rechts: y","Wie in ကျ."],
    ["ရရစ်=ya. yiʔ","Rahmen ringsum: y oder r","Wie in မြ."],
    ["ဝဆွဲ=wa. hswä:","Kreis unten: w","Wie in ကွ."],
    ["ဟထိုး=ha. hto:","Haken unten: Hauch","Wie in မှ."]]},
  {id:"zname4", titel:"Satzzeichen", tipp:"Burmesisch kennt nur zwei Satzzeichen: ၊ trennt wie ein Komma, ။ beendet den Satz. Leerzeichen stehen zwischen Satzteilen, nicht zwischen Wörtern.", w:[
    ["ပုဒ်ကလေး=pouʔ kə le:","ein Strich: Komma"],
    ["ပုဒ်မ=pouʔ ma.","zwei Striche: Satzende"],
    ["ကြီး=kyi:","groß"],
    ["ငယ်=ngä","klein"]]}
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
/* Umschrift für Wörter, die nur in Erklärungen vorkommen */
const LESEN = {
  "က":"ka.", "လား":"la:", "လဲ":"lä:", "ပါ":"ba", "စာ":"sa", "စား":"sa:", "စ":"sa.", "စပ်":"saʔ", "ဆယ်":"hsä", "ဆယ့်":"hsä.", "ဘာ":"ba", "နောက်":"nauʔ",
  "ကောင်း":"kaun:", "ကြ":"kya.", "တယ်":"dä", "ဘူး":"bu:", "လို":"lo", "တတ်":"taʔ", "မယ်":"mä", "နာရီ":"na yi", "ဦး":"u:", "ဒေါ်":"dɔ"
};
/* Die 33 Buchstaben in der Reihenfolge der Schultafel */
const TAFEL = ["က ခ ဂ ဃ င", "စ ဆ ဇ ဈ ည", "ဋ ဌ ဍ ဎ ဏ", "တ ထ ဒ ဓ န", "ပ ဖ ဗ ဘ မ", "ယ ရ လ ဝ သ", "ဟ ဠ အ"].map(z => z.split(" "));
if (typeof module !== "undefined") module.exports = { KURS, DIALOGE, LESEN, TAFEL };

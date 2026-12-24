/* B2 — Yuqori örta daraja: CEFR imtihonida 51+ ball uçun kerakli grammatika */
window.LESSONS = window.LESSONS || [];
LESSONS.push(
{
    id: "b2-01", lv: "B2", t: "Past Perfect", uz: "Ötmişdan ham oldin bölgan iş — had done",
    s: `Ötmişda ikkita voqea bor, biri ikkinçisidan <b>oldin</b> bölgan. Oldingisini <b>had + 3-şakl</b> bilan aytamiz. Hikoya aytişda bu juda kerak.`,
    b: `<h2>Tuzilişi</h2>
<div class="rule"><span class="formula">Ega + had + V3</span><br>Hamma ega uçun bir xil: I had, she had, they had. Qisqasi: I'd, she'd.</div>
<table><tr><th>Şakl</th><th>Misol</th></tr>
<tr><td>Darak</td><td><span class="say">The train had left when we arrived.</span></td></tr>
<tr><td>Inkor</td><td><span class="say">I hadn't seen her before that day.</span></td></tr>
<tr><td>Söroq</td><td><span class="say">Had you eaten before you came?</span></td></tr></table>
<h2>Qaysi voqea oldin?</h2>
<p><span class="say">When I got home, my wife cooked dinner.</span> — avval keldim, keyin u ovqat qildi.<br><span class="say">When I got home, my wife had cooked dinner.</span> — kelganimda ovqat allaqaçon tayyor edi.</p>
<p>Köp uçraydigan sözlar: <b>already, just, never, by the time, before, after, until</b>.</p>
<div class="warn"><span class="bad">I had gone there yesterday.</span> → <span class="good">I went there yesterday.</span><br>Bitta voqea bölsa, Past Simple yetadi. Past Perfect faqat ikkinçi voqea bilan soliştirganda kerak.</div>
<div class="tip">Speaking 2-qismda hikoya aytganda bitta Past Perfect işlating: <span class="say">I was nervous because I had never spoken in public before.</span></div>`,
    ex: [["By the time the police came, the thief had disappeared.", "Politsiya kelgunça öğri yöqolgan edi."], ["She was tired because she had worked all night.", "U tuni bilan işlagani uçun çarçagan edi."], ["I realised that I had left my passport at home.", "Pasportimni uyda qoldirganimni angladim."], ["They had been married for ten years when they moved.", "Köçganlarida turmuş qurganlariga ön yil bölgan edi."]],
    q: [
        ["mc", "When we got to the cinema, the film ___.", "had already begun|has already begun|already begins"],
        ["mc", "I couldn't pay because I ___ my wallet at home.", "had left|have left|leave"],
        ["mc", "I ___ him yesterday at the market.", "saw|had seen|have seen", "Bitta voqea va aniq vaqt: Past Simple."],
        ["fill", "She had never ___ sushi before that evening. (eat)", "eaten"],
        ["fill", "By the time I woke up, everybody had ___. (leave)", "left"],
        ["fill", "___ you met her before the party?", "had"],
        ["ord", "The shop had closed before we arrived.", "Biz kelgunça dökon yopilgan edi."],
        ["lis", "He was sad because he had lost his job.", "Işini yöqotgani uçun xafa edi."]
    ]
},
{
    id: "b2-02", lv: "B2", t: "Present Perfect Continuous", uz: "Ançadan beri davom etyapti — have been doing",
    s: `Iş ötmişda boşlangan va <b>hali davom etyapti</b> yoki izi körinib turibdi. Urğu natijaga emas, <b>jarayon va davomiylikka</b> tuşadi.`,
    b: `<h2>Tuzilişi</h2>
<div class="rule"><span class="formula">Ega + have / has + been + V-ing</span></div>
<table><tr><th>Maqsad</th><th>Misol</th></tr>
<tr><td>Qança vaqtdan beri</td><td><span class="say">I have been learning English for two years.</span></td></tr>
<tr><td>Körinib turgan sabab</td><td><span class="say">Your eyes are red. Have you been crying?</span></td></tr>
<tr><td>Oxirgi paytlardagi odat</td><td><span class="say">She has been working too much lately.</span></td></tr></table>
<h2>Oddiymi yoki davomlimi?</h2>
<table><tr><th>Natija, soni</th><th>Jarayon, davomiyligi</th></tr>
<tr><td><span class="say">I have written three letters.</span></td><td><span class="say">I have been writing letters all morning.</span></td></tr>
<tr><td><span class="say">He has read the book.</span></td><td><span class="say">He has been reading since lunch.</span></td></tr></table>
<div class="warn"><span class="bad">I have been knowing him for years.</span> → <span class="good">I have known him for years.</span><br><b>know, like, want, believe, own</b> kabi holat fe'llari -ing olmaydi.</div>
<div class="tip"><b>for</b> davomiylik bilan (for two hours), <b>since</b> boşlanğiç nuqta bilan (since Monday).</div>`,
    ex: [["How long have you been waiting?", "Qançadan beri kutyapsiz?"], ["It has been raining since morning.", "Ertalabdan beri yomğir yoğyapti."], ["They have been looking for a flat for months.", "Ular oylab kvartira qidirişyapti."], ["I'm out of breath because I've been running.", "Yugurganim uçun nafasim qaytyapti."]],
    q: [
        ["mc", "How long ___ here?", "have you been working|are you working|do you work"],
        ["mc", "I ___ five emails this morning.", "have written|have been writing|am writing", "Soni aytilgan: natija muhim."],
        ["mc", "I ___ her since school.", "have known|have been knowing|know"],
        ["fill", "She has been ___ for three hours. (study)", "studying"],
        ["fill", "We have been living here ___ 2015.", "since"],
        ["fill", "He has been painting the room ___ two days.", "for"],
        ["ord", "I have been trying to call you all day.", "Kun böyi sizga qönğiroq qilişga urinyapman."],
        ["lis", "What have you been doing lately?", "Oxirgi paytlarda nima bilan bandsiz?"]
    ]
},
{
    id: "b2-03", lv: "B2", t: "Third Conditional va aralaş şart", uz: "Ötmişni özgartirib bölmaydi — If I had known...",
    s: `Bölib ötgan işni «boşqaça bölganda edi» deb tasavvur qilamiz. Afsus, tanqid va xulosa uçun eng kerakli tuziliş.`,
    b: `<h2>Third Conditional: ötmiş va ötmiş</h2>
<div class="rule"><span class="formula">If + had + V3, ... would have + V3</span><br><span class="say">If I had studied, I would have passed.</span> (Öqimaganman va ötmaganman.)</div>
<h2>Aralaş şart: ötmiş va hozir</h2>
<div class="rule"><span class="formula">If + had + V3, ... would + V1 (now)</span><br><span class="say">If I had saved money, I would have a car now.</span></div>
<table><tr><th>Tur</th><th>Qaysi vaqt</th><th>Misol</th></tr>
<tr><td>First</td><td>real kelajak</td><td>If I have time, I will help.</td></tr>
<tr><td>Second</td><td>xayoliy hozir</td><td>If I had time, I would help.</td></tr>
<tr><td>Third</td><td>özgarmas ötmiş</td><td>If I had had time, I would have helped.</td></tr></table>
<p><b>would</b> örniga <b>might</b> yoki <b>could</b> ham böladi: <span class="say">We might have won.</span></p>
<div class="warn"><span class="bad">If I would have known...</span> → <span class="good">If I had known...</span><br>if qismida would işlatilmaydi.</div>
<div class="tip">Rasmiy yozuvda if tuşib qolişi mumkin: <span class="say">Had I known, I would have come.</span></div>`,
    ex: [["If you had told me, I would have helped you.", "Aytganingizda yordam bergan bölardim."], ["We wouldn't have got lost if we had taken a map.", "Xarita olganimizda adaşmagan bölardik."], ["If she hadn't missed the bus, she would be here now.", "Avtobusdan qolmaganida hozir şu yerda bölardi."], ["He could have died if the doctor hadn't come.", "Şifokor kelmaganida ölişi mumkin edi."]],
    q: [
        ["mc", "If I had seen him, I ___ hello.", "would have said|would say|had said"],
        ["mc", "If they ___ earlier, they wouldn't have missed the plane.", "had left|left|would have left"],
        ["mc", "If I had learned to drive, I ___ take the bus every day now.", "wouldn't have to|wouldn't have had to|won't", "Natija hozirda: would + V1."],
        ["fill", "If you had ___ me, I would have come. (ask)", "asked"],
        ["fill", "She would have ___ the exam if she had studied. (pass)", "passed"],
        ["fill", "If we had booked early, we ___ have paid less.", "would|'d|could|might"],
        ["ord", "If I had known, I would have called you.", "Bilganimda sizga qönğiroq qilgan bölardim."],
        ["lis", "It would have been better if you had waited.", "Kutganingizda yaxşiroq bölardi."]
    ]
},
{
    id: "b2-04", lv: "B2", t: "Must have, might have, can't have", uz: "Ötmiş haqida taxmin",
    s: `Nima bölganini körmaganmiz, lekin belgilarga qarab <b>taxmin</b> qilamiz. Listening va Reading'da «oçiq aytilmagan ma'lumot» savollari köpinça şunga tayanadi.`,
    b: `<h2>Işonç darajasi</h2>
<table><tr><th>Tuziliş</th><th>Ma'no</th><th>Misol</th></tr>
<tr><td><b>must have + V3</b></td><td>aniq şunday bölgan</td><td><span class="say">The ground is wet. It must have rained.</span></td></tr>
<tr><td><b>might / could have + V3</b></td><td>böliş mumkin</td><td><span class="say">She might have forgotten.</span></td></tr>
<tr><td><b>can't have + V3</b></td><td>bölişi mumkin emas</td><td><span class="say">He can't have seen us.</span></td></tr></table>
<h2>Şu tuziliş, boşqa ma'no</h2>
<table><tr><th>Tuziliş</th><th>Ma'no</th><th>Misol</th></tr>
<tr><td><b>should have + V3</b></td><td>kerak edi, qilinmadi</td><td><span class="say">You should have told me.</span></td></tr>
<tr><td><b>needn't have + V3</b></td><td>qilindi, lekin şart emasdi</td><td><span class="say">You needn't have bought bread.</span></td></tr></table>
<p>Hozir haqida taxmin bölsa, have kerak emas: <span class="say">You must be tired.</span> <span class="say">She can't be at home.</span></p>
<div class="warn"><span class="bad">He mustn't have seen us.</span> → <span class="good">He can't have seen us.</span><br>«Bölişi mumkin emas» degan taxminda can't işlatiladi.</div>`,
    ex: [["You must have left your phone in the taxi.", "Telefoningizni taksida qoldirgan bölsangiz kerak."], ["They might have taken the wrong road.", "Ular notöğri yöldan ketgan bölişi mumkin."], ["She can't have finished already.", "U allaqaçon tugatgan bölişi mumkin emas."], ["I should have listened to you.", "Sizga quloq solişim kerak edi."]],
    q: [
        ["mc", "Nobody answers. They ___ gone out.", "must have|must|should"],
        ["mc", "He was with me all day, so he ___ stolen the car.", "can't have|must have|should have"],
        ["mc", "I'm not sure, but she ___ missed the bus.", "might have|must have|can't have"],
        ["mc", "You failed? You ___ studied harder.", "should have|must have|can't have"],
        ["fill", "The streets are white. It must have ___. (snow)", "snowed"],
        ["fill", "You ___ be hungry. You haven't eaten all day.", "must"],
        ["ord", "They must have forgotten about the meeting.", "Ular yiğiliş haqida unutgan bölsa kerak."],
        ["lis", "I should have called you earlier.", "Sizga ertaroq qönğiroq qilişim kerak edi."]
    ]
},
{
    id: "b2-05", lv: "B2", t: "Murakkab passive va have something done", uz: "Aytişlariça... va boşqaga qildiriş",
    s: `Yangilik va maqolalarda «aytişlariça», «hisoblanişiça» degan gaplar passive bilan beriladi. Yana bir foydali tuziliş: işni özimiz emas, <b>usta qilgan</b>.`,
    b: `<h2>It is said that... / He is said to...</h2>
<table><tr><th>Birinçi usul</th><th>Ikkinçi usul</th></tr>
<tr><td><span class="say">It is said that he is very rich.</span></td><td><span class="say">He is said to be very rich.</span></td></tr>
<tr><td><span class="say">It is believed that they left the country.</span></td><td><span class="say">They are believed to have left the country.</span></td></tr></table>
<p>Şunday fe'llar: <b>say, believe, think, expect, report, know</b>. Ötmiş haqida bölsa: <b>to have + V3</b>.</p>
<h2>Modal va passive</h2>
<div class="rule"><span class="formula">modal + be + V3</span><br><span class="say">The report must be finished today.</span> <span class="say">The bridge can't be repaired.</span></div>
<h2>Have something done</h2>
<div class="rule"><span class="formula">have / get + narsa + V3</span><br><span class="say">I had my hair cut.</span> (sartaroş kesdi)</div>
<div class="warn"><span class="bad">I cut my hair yesterday.</span> — «öz soçimni özim kesdim» degani.<br><span class="good">I had my hair cut yesterday.</span></div>
<div class="tip">Writing'da rasmiyroq çiqadi: «People think» örniga <span class="say">It is widely believed that ...</span></div>`,
    ex: [["The new hospital is expected to open in May.", "Yangi şifoxona mayda oçilişi kutilmoqda."], ["We are having our kitchen painted.", "Oşxonamizni böyatyapmiz."], ["It is thought that the painting was stolen.", "Rasm öğirlangan deb taxmin qilinmoqda."], ["This medicine should be kept in a cool place.", "Bu dori salqin joyda saqlanişi kerak."]],
    q: [
        ["mc", "She is said ___ five languages.", "to speak|speaking|that speaks"],
        ["mc", "I need to have my car ___.", "repaired|repair|repairing"],
        ["mc", "The work must ___ by Friday.", "be done|do|been done"],
        ["fill", "It is ___ that prices will rise. (expect)", "expected"],
        ["fill", "He had his photo ___ for the passport. (take)", "taken"],
        ["fill", "The man is believed to ___ left the city.", "have"],
        ["ord", "The museum is expected to open next year.", "Muzey kelasi yil oçilişi kutilmoqda."],
        ["lis", "Where did you have your hair cut?", "Soçingizni qayerda kestirdingiz?"]
    ]
},
{
    id: "b2-06", lv: "B2", t: "Although, despite, however, whereas", uz: "Fikrlarni boğlaş va qarşi qöyiş",
    s: `Writing bahosi köp jihatdan <b>boğlovçilarga</b> boğliq. Hammasi «lekin» degani, ammo gapdagi örni boşqa.`,
    b: `<h2>Qarşi qöyiş</h2>
<table><tr><th>Söz</th><th>Keyin nima keladi</th><th>Misol</th></tr>
<tr><td><b>although / even though</b></td><td>gap (ega + fe'l)</td><td><span class="say">Although it was late, we went out.</span></td></tr>
<tr><td><b>despite / in spite of</b></td><td>ot yoki -ing</td><td><span class="say">Despite the rain, we went out.</span></td></tr>
<tr><td><b>however</b></td><td>yangi gap, vergul bilan</td><td><span class="say">It was late. However, we went out.</span></td></tr>
<tr><td><b>whereas / while</b></td><td>ikki narsani soliştiradi</td><td><span class="say">I like tea, whereas my wife prefers coffee.</span></td></tr></table>
<h2>Qöşiş va natija</h2>
<table><tr><th>Maqsad</th><th>Sözlar</th></tr>
<tr><td>Qöşiş</td><td><b>in addition, moreover, furthermore, as well as</b></td></tr>
<tr><td>Natija</td><td><b>as a result, therefore, consequently</b></td></tr>
<tr><td>Sabab</td><td><b>because of + ot, due to + ot, since + gap</b></td></tr></table>
<div class="warn"><span class="bad">Although it was cold, but we swam.</span> → <span class="good">Although it was cold, we swam.</span><br>Özbekçadagi «garçi ..., lekin» ikkalasi birga işlatilmaydi.</div>
<div class="warn"><span class="bad">Despite it was cold...</span> → <span class="good">Despite the cold... / Despite the fact that it was cold...</span></div>`,
    ex: [["Even though he is rich, he lives in a small flat.", "Boy bölişiga qaramay, kiçik kvartirada yaşaydi."], ["In spite of feeling ill, she went to work.", "Özini yomon his qilsa ham işga bordi."], ["The flight was cancelled due to the storm.", "Reys böron tufayli bekor qilindi."], ["The hotel was expensive. Moreover, it was dirty.", "Mehmonxona qimmat edi. Buning ustiga iflos."]],
    q: [
        ["mc", "___ the traffic, we arrived on time.", "Despite|Although|However"],
        ["mc", "___ I was tired, I couldn't sleep.", "Although|Despite|In spite of"],
        ["mc", "The plan is good. ___, it is too expensive.", "However|Although|Whereas"],
        ["mc", "He is tall, ___ his brother is short.", "whereas|despite|however"],
        ["fill", "In ___ of the noise, the baby slept.", "spite"],
        ["fill", "The match was stopped because ___ the rain.", "of"],
        ["ord", "Although it was raining, they kept playing.", "Yomğir yoğayotgan bölsa ham öynaşda davom etişdi."],
        ["lis", "Despite having a map, we got lost.", "Xaritamiz bölsa ham adaşib qoldik."]
    ]
},
{
    id: "b2-07", lv: "B2", t: "I wish, if only, would rather", uz: "Afsus va xohiş",
    s: `«Koşki» demoqçi bölganda fe'l zamoni <b>bir qadam orqaga</b> siljiydi: hozir haqida bölsa Past Simple, ötmiş haqida bölsa Past Perfect.`,
    b: `<h2>I wish / If only</h2>
<table><tr><th>Nima haqida</th><th>Tuziliş</th><th>Misol</th></tr>
<tr><td>Hozirgi holat</td><td>wish + Past Simple</td><td><span class="say">I wish I spoke Spanish.</span></td></tr>
<tr><td>Ötmiş, afsus</td><td>wish + had V3</td><td><span class="say">I wish I had bought it.</span></td></tr>
<tr><td>Boşqaning odati</td><td>wish + would</td><td><span class="say">I wish you would listen.</span></td></tr></table>
<p><b>If only</b> kuçliroq: <span class="say">If only I had more time!</span></p>
<h2>Would rather, had better</h2>
<table><tr><th>Tuziliş</th><th>Ma'no</th><th>Misol</th></tr>
<tr><td>would rather + V1</td><td>afzal köraman</td><td><span class="say">I'd rather stay at home.</span></td></tr>
<tr><td>would rather + ega + Past</td><td>siz ... qilsangiz yaxşi edi</td><td><span class="say">I'd rather you didn't smoke.</span></td></tr>
<tr><td>had better + V1</td><td>... qilgani ma'qul (ogohlantiriş)</td><td><span class="say">You'd better hurry.</span></td></tr></table>
<div class="warn"><span class="bad">I wish I have a car.</span> → <span class="good">I wish I had a car.</span></div>`,
    ex: [["I wish I lived near the sea.", "Koşki dengizga yaqin yaşasam."], ["If only we had left earlier!", "Koşki ertaroq çiqqan bölsak edi!"], ["I'd rather not talk about it.", "Bu haqda gapirmaganim ma'qul."], ["You'd better take an umbrella.", "Soyabon olganingiz ma'qul."]],
    q: [
        ["mc", "I don't have a garden. I wish I ___ one.", "had|have|would have"],
        ["mc", "I wish I ___ harder at school.", "had worked|worked|have worked", "Ötmiş haqida afsus: had + V3."],
        ["mc", "I'd rather ___ tonight.", "stay in|to stay in|staying in"],
        ["fill", "You'd better ___ a doctor. (see)", "see"],
        ["fill", "If ___ I could fly!", "only"],
        ["fill", "I wish it ___ stop raining.", "would"],
        ["ord", "I wish I had listened to my parents.", "Koşki ota-onamga quloq solgan bölsam."],
        ["lis", "I'd rather you didn't tell anyone.", "Heç kimga aytmasangiz yaxşi edi."]
    ]
},
{
    id: "b2-08", lv: "B2", t: "Rasmiy va norasmiy uslub", uz: "Döstga xat va rahbarga xat farqi",
    s: `Writing 1-qismda <b>bitta vaziyat böyiça ikkita xat</b> yoziladi: döstga va rasmiy şaxsga. Uslubni aralaştirib yuboriş ballni pasaytiradi.`,
    b: `<h2>Bir fikr, ikki uslub</h2>
<table><tr><th>Döstga</th><th>Rasmiy</th></tr>
<tr><td>Hi Sam,</td><td>Dear Sir or Madam, / Dear Mr Brown,</td></tr>
<tr><td>I'm writing to tell you...</td><td>I am writing to inform you that ...</td></tr>
<tr><td>Can you...?</td><td>I would be grateful if you could ...</td></tr>
<tr><td>I'm sorry, but...</td><td>I am afraid that ... / Unfortunately, ...</td></tr>
<tr><td>Why don't we...?</td><td>I would like to suggest + -ing ...</td></tr>
<tr><td>But / So</td><td>However / Therefore</td></tr>
<tr><td>Write soon! Best,</td><td>I look forward to hearing from you. Yours faithfully, / Yours sincerely,</td></tr></table>
<div class="rule"><b>Dear Sir or Madam</b> → <b>Yours faithfully</b> · <b>Dear Mr Brown</b> → <b>Yours sincerely</b></div>
<h2>Rasmiy xat tartibi</h2>
<p>1. Nega yozyapman. 2. Muammo va uning ta'siri. 3. Taklif yoki talab. 4. Yakun.</p>
<div class="warn">Rasmiy xatda qisqartma işlatilmaydi: <span class="bad">I'm writing, don't, can't</span> → <span class="good">I am writing, do not, cannot</span></div>
<div class="warn"><span class="bad">I look forward to hear from you.</span> → <span class="good">I look forward to hearing from you.</span></div>`,
    ex: [["I am writing to complain about the service.", "Xizmat ustidan şikoyat qiliş uçun yozyapman."], ["I would like to suggest opening the library on Sundays.", "Kutubxonani yakşanba kunlari oçişni taklif qilaman."], ["I would be grateful if you could reply by Friday.", "Juma kunigaça javob bersangiz, minnatdor bölardim."], ["I look forward to hearing from you.", "Javobingizni kutib qolaman."]],
    q: [
        ["mc", "Which is formal?", "I would be grateful if you could help.|Can you help me?|Give me a hand, please."],
        ["mc", "Dear Sir or Madam, ... Yours ___,", "faithfully|sincerely|love"],
        ["mc", "I look forward to ___ from you.", "hearing|hear|heard"],
        ["fill", "I am writing to ___ about the noise. (şikoyat qilmoq)", "complain"],
        ["fill", "I would like to suggest ___ a meeting. (organise)", "organising|organizing"],
        ["fill", "I would be ___ if you could send me the details.", "grateful"],
        ["ord", "I am writing in response to your email.", "Xatingizga javoban yozyapman."],
        ["lis", "Unfortunately, I will not be able to attend.", "Afsuski, qatnaşa olmayman."]
    ]
}
);

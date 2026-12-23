/* Kundalik iboralar: inglizça | özbekça | eslatma (ixtiyoriy) */
window.PHRASES = [
{ id: "greetings", ico: "wave", t: "Salomlaşiş va tanişuv", en: "Greetings & introductions", tip: "birinçi taassurot uçun eng kerakli gaplar.", items: `
Hello! / Hi! | Salom! | Hi — norasmiy
Good morning. | Xayrli tong. | 12:00 gaça
Good afternoon. | Xayrli kun. | 12:00 dan 18:00 gaça
Good evening. | Xayrli keç. | 18:00 dan keyin
How are you? | Qalaysiz? |
I'm fine, thanks. And you? | Yaxşi, rahmat. Özingiz-çi? |
Not bad. | Yomon emas. |
Nice to meet you. | Tanişganimdan xursandman. | birinçi uçraşuvda
My name is Humoyun. | Mening ismim Humoyun. |
Where are you from? | Qayerdansiz? |
I'm from Uzbekistan. | Men Özbekistondanman. |
What do you do? | Nima iş qilasiz? | kasbni söraş
I'm a teacher. | Men öqituvçiman. |
See you later! | Keyinroq körişamiz! |
Have a nice day! | Kuningiz yaxşi ötsin! |
Goodbye. / Bye! | Xayr. |
`, dialog: [["A", "Hi! I'm Anna. Nice to meet you."], ["B", "Nice to meet you too. I'm Humoyun."], ["A", "Where are you from, Humoyun?"], ["B", "I'm from Tashkent, Uzbekistan. And you?"], ["A", "I'm from Canada. What do you do?"], ["B", "I'm a teacher. I teach programming."]] },
{ id: "polite", ico: "heart", t: "Xuşmuomala iboralar", en: "Being polite", tip: "please, thank you va sorry — ingliz tilida juda köp işlatiladi.", items: `
Please. | Iltimos. |
Thank you very much. | Katta rahmat. |
You're welcome. | Arzimaydi. | rahmatga javob
Excuse me. | Keçirasiz. | e'tiborni jalb qiliş
Sorry. / I'm sorry. | Keçirasiz. / Uzr. | xato uçun
No problem. | Heç qisi yöq. |
Could you help me, please? | Iltimos, yordam bera olasizmi? |
Could you repeat that, please? | Iltimos, qaytara olasizmi? |
Sorry, I don't understand. | Keçirasiz, tuşunmadim. |
Could you speak more slowly? | Sekinroq gapira olasizmi? |
What does this mean? | Bu nimani anglatadi? |
How do you say this in English? | Buni inglizça qanday aytiladi? |
Can I ask you something? | Sizdan bir narsa sörasam böladimi? |
That's very kind of you. | Juda mehribonsiz. |
` },
{ id: "cafe", ico: "cup", t: "Kafe va restoran", en: "At a café or restaurant", items: `
A table for two, please. | Ikki kişilik stol, iltimos. |
Can I see the menu, please? | Menyuni körsam böladimi? |
Are you ready to order? | Buyurtma berişga tayyormisiz? | ofitsiant söraydi
I'd like a coffee, please. | Bitta qahva, iltimos. | I'd like = I would like
What do you recommend? | Nimani tavsiya qilasiz? |
I'll have the chicken soup. | Men tovuq şörvasini olaman. |
Does it have nuts in it? | Uning tarkibida yonğoq bormi? |
Could I have some water? | Ozroq suv olsam böladimi? |
For here or to take away? | Şu yerdami yoki olib ketasizmi? |
It's delicious! | Juda mazali! |
Can I have the bill, please? | Hisobni olsam böladimi? | AQŞda: the check
Can I pay by card? | Karta bilan tölasam böladimi? |
Keep the change. | Qaytimi qolsin. |
`, dialog: [["Waiter", "Good evening. Are you ready to order?"], ["You", "Yes. I'd like the chicken soup, please."], ["Waiter", "Anything to drink?"], ["You", "Just some water, please."], ["Waiter", "Sure. Anything else?"], ["You", "No, that's all. Thank you."]] },
{ id: "shop", ico: "bag", t: "Dökonda", en: "Shopping", items: `
How much is this? | Bu qança turadi? |
How much are these? | Bular qança turadi? | köplik uçun
I'm just looking, thanks. | Şunçaki körayapman, rahmat. | sotuvçi yordam taklif qilsa
Do you have this in a bigger size? | Buning kattaroq ölçami bormi? |
Can I try it on? | Kiyib körsam böladimi? |
Where are the changing rooms? | Kiyim almaştiriş xonasi qayerda? |
It's too expensive. | Bu juda qimmat. |
Do you have anything cheaper? | Arzonroği bormi? |
I'll take it. | Uni olaman. |
Can I have a bag, please? | Paket bersangiz. |
Can I return it? | Uni qaytarsam böladimi? |
Can I have a receipt? | Çek bera olasizmi? |
` },
{ id: "directions", ico: "compass", t: "Yöl söraş va körsatiş", en: "Asking for directions", items: `
Excuse me, where is the station? | Keçirasiz, vokzal qayerda? |
How do I get to the city centre? | Şahar markaziga qanday borsam böladi? |
Is it far from here? | Bu yerdan uzoqmi? |
Is there a bank near here? | Yaqin atrofda bank bormi? |
Go straight on. | Töğriga yuring. |
Turn left at the traffic lights. | Svetofordan çapga buriling. |
Take the second street on the right. | Öngdagi ikkinçi köçaga buriling. |
It's next to the museum. | U muzey yonida. |
It's opposite the park. | U park röparasida. |
It's about ten minutes on foot. | Piyoda taxminan ön daqiqa. |
You can't miss it. | Adaşib ketmaysiz. | oson topiladi
Can you show me on the map? | Xaritada körsata olasizmi? |
`, dialog: [["You", "Excuse me, how do I get to the museum?"], ["Man", "Go straight on and turn left at the traffic lights."], ["You", "Is it far?"], ["Man", "No, it's about five minutes on foot. It's opposite the park."], ["You", "Thank you very much!"], ["Man", "You're welcome."]] },
{ id: "transport", ico: "train", t: "Transport va aeroport", en: "Transport & the airport", items: `
A ticket to Samarkand, please. | Samarqandgaça bitta çipta, iltimos. |
Single or return? | Bir tomonlamami yoki borib-kelişmi? |
What time does the next train leave? | Keyingi poyezd soat neçada jönaydi? |
Which platform is it? | Qaysi platforma? |
Does this bus go to the airport? | Bu avtobus aeroportga boradimi? |
Where can I check in? | Röyxatdan qayerda ötsam böladi? |
Here is my passport. | Mana pasportim. |
Window or aisle seat? | Deraza yonidami yoki yöl tomondami? |
My flight is delayed. | Reysim keçikyapti. |
I've lost my luggage. | Yukimni yöqotib qöydim. |
Can you take me to this address? | Meni şu manzilga olib borasizmi? | taksida
Please stop here. | Iltimos, şu yerda töxtang. |
` },
{ id: "hotel", ico: "bed", t: "Mehmonxonada", en: "At a hotel", items: `
I have a reservation. | Menda bron bor. |
I'd like to check in, please. | Röyxatdan ötmoqçiman. |
Do you have any rooms available? | Böş xonalaringiz bormi? |
How much is it per night? | Bir keçasi qança turadi? |
Is breakfast included? | Nonuşta narxga kiradimi? |
What's the Wi-Fi password? | Wi-Fi paroli qanday? |
What time is check-out? | Soat neçada xonani böşatiş kerak? |
The air conditioning doesn't work. | Konditsioner işlamayapti. |
Could I have another towel? | Yana bitta söçiq bera olasizmi? |
Could you call a taxi for me? | Menga taksi çaqirib bera olasizmi? |
` },
{ id: "doctor", ico: "cross", t: "Şifokor va dorixona", en: "At the doctor's", items: `
I don't feel well. | Özimni yaxşi his qilmayapman. |
I'd like to make an appointment. | Qabulga yozilmoqçiman. |
I have a headache. | Boşim oğriyapti. |
My throat hurts. | Tomoğim oğriyapti. |
I've had a fever since yesterday. | Keçadan beri isitmam bor. |
I'm allergic to penicillin. | Penitsillinga allergiyam bor. |
How often should I take it? | Uni qança tez-tez içişim kerak? |
Twice a day after meals. | Kuniga ikki marta ovqatdan keyin. |
Do I need a prescription? | Retsept kerakmi? |
Do you have something for a cold? | Şamollaşga qarşi biror narsa bormi? |
Call an ambulance! | Tez yordam çaqiring! | favqulodda holat
` },
{ id: "phone", ico: "phone", t: "Telefon va xabarlar", en: "On the phone", items: `
Hello, this is Humoyun. | Alo, bu Humoyun. | «I am Humoyun» deyilmaydi
Can I speak to Mr Brown, please? | Janob Braun bilan gaplaşsam böladimi? |
Just a moment, please. | Bir daqiqa, iltimos. |
He's not available right now. | U hozir band. |
Can I leave a message? | Xabar qoldirsam böladimi? |
Could you ask him to call me back? | Menga qayta qöngiroq qilişini aytib qöyasizmi? |
Sorry, I can't hear you very well. | Keçirasiz, sizni yaxşi eşitmayapman. |
I think you have the wrong number. | Menimça, notöğri raqam terdingiz. |
I'll text you the address. | Manzilni SMS qilib yuboraman. |
Talk to you soon. | Tez orada gaplaşamiz. |
` },
{ id: "smalltalk", ico: "speech", t: "Kiçik suhbat", en: "Small talk", tip: "notanişlar va hamkasblar bilan oddiy suhbatni boşlaş.", items: `
Lovely weather today, isn't it? | Bugun havo ajoyib, şunday emasmi? |
How was your weekend? | Dam oliş kunlaringiz qanday ötdi? |
What do you do in your free time? | Böş vaqtingizda nima qilasiz? |
Have you been here before? | Bu yerda oldin bölganmisiz? |
How long have you lived here? | Bu yerda qançadan beri yaşaysiz? |
That sounds great! | Zör ekan! |
Really? That's interesting. | Rostdanmi? Qiziq ekan. |
I know what you mean. | Nima demoqçiligingizni tuşunaman. |
By the way, ... | Aytgança, ... |
It was nice talking to you. | Siz bilan suhbatlaşganimdan xursandman. |
` },
{ id: "work", ico: "code", t: "Işda va darsda", en: "At work & in class", items: `
Let's get started. | Boşlaymiz. |
Does everyone agree? | Hamma rozimi? |
I have a question. | Menda savol bor. |
Could you explain that again? | Buni yana bir bor tuşuntirib bera olasizmi? |
I'll send you an email. | Sizga xat yuboraman. |
When is the deadline? | Topşiriş muddati qaçon? |
I'm working on it. | Uning ustida işlayapman. |
Sorry I'm late. | Keçikkanim uçun uzr. |
Can we reschedule the meeting? | Majlisni boşqa vaqtga köçirsak böladimi? |
Good job! / Well done! | Barakalla! |
Let's take a short break. | Qisqa tanaffus qilaylik. |
See you tomorrow. | Ertaga körişamiz. |
` },
{ id: "emergency", ico: "siren", t: "Favqulodda holatlar", en: "Emergencies", items: `
Help! | Yordam beringlar! |
Call the police! | Politsiya çaqiring! |
I need a doctor. | Menga şifokor kerak. |
There's been an accident. | Avariya bölgan. |
I've lost my passport. | Pasportimni yöqotib qöydim. |
My wallet has been stolen. | Hamyonimni öğirlab ketişdi. |
Where is the nearest hospital? | Eng yaqin kasalxona qayerda? |
Fire! | Yonğin! |
Is everyone OK? | Hamma yaxşimi? |
Please hurry! | Iltimos, tezroq! |
` }
];

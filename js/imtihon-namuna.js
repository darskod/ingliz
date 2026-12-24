/* Tayyor strukturalar (imtihon-topshiriq.js dan keyin yuklanadi) */
(function () {
  /* ---------- Tayyor strukturalar ---------- */
  EXAM_TASKS.frames = {
    writing: [
      { t: "1.1. Döstga xat", n: "50 söz, 5–6 daqiqa", s: [
        ["Salom", "Hi [ism],"],
        ["Yangilik", "Have you heard the news? / Guess what! ..."],
        ["His", "I'm so [disappointed / angry / excited], because ..."],
        ["Reja", "I'm going to ... / I think I'll ..."],
        ["Savol", "What about you? / Do you want to ...?"],
        ["Yakun", "Love, / Best, / See you soon, [ism]"]],
        tip: "Qisqartma işlating: I'm, don't, can't. Vaziyatni töliq qayta aytmang, bitta gap yetadi." },
      { t: "1.2. Rasmiy xat", n: "120–150 söz, 18–20 daqiqa", s: [
        ["Murojaat", "Dear Sir or Madam, / Dear Mr Brown,"],
        ["Nega yozyapman", "I am writing in response to your email about ... / I am writing to complain about ..."],
        ["Tuşunaman, lekin", "I understand that ... However, I am concerned about ..."],
        ["Sabab va ta'sir", "The main problem is that ... As a result, ..."],
        ["Taklif", "I would like to suggest ... / You could also ... / Alternatively, ..."],
        ["Kutilgan javob", "I would be grateful if you could ... I look forward to hearing from you."],
        ["Yakun", "Yours faithfully, (Sir or Madam) / Yours sincerely, (Mr Brown) + ism, familiya"]],
        tip: "Qisqartma yozmang. Kamida ikkita aniq taklif bering va har biriga bitta gap izoh qöşing." },
      { t: "2. Fikr bildiriş (post)", n: "180–200 söz, 28–30 daqiqa", s: [
        ["Kiriş va fikr", "This is an interesting question. In my opinion, ... / I agree that ..., but ..."],
        ["Birinçi dalil", "The main argument is that ... For example, ..."],
        ["Şaxsiy misol", "A friend of mine ... / When I was at school, ..."],
        ["Qarşi fikr", "On the other hand, it is true that ... However, ..."],
        ["Yeçim", "For this reason, I believe that ... should ..."],
        ["Xulosa", "To sum up, ... / In conclusion, ..."]],
        tip: "Har bir paragrafda bitta fikr. Bitta haqiqiy misol uçta umumiy gapdan yaxşiroq." },
      { t: "2. Maqola yoki blog", n: "180–200 söz, 28–30 daqiqa", s: [
        ["Sarlavha", "Savol yoki qisqa ibora: Is it possible to ...?"],
        ["Öquvçini jalb qiliş", "Imagine that ... / We all know that feeling. ..."],
        ["Birinçi maslahat", "The first thing is ... In my experience, ..."],
        ["Ikkinçi maslahat", "Secondly, ... As a result, ..."],
        ["Uçinçi maslahat", "Finally, do not ... / Most importantly, ..."],
        ["Yakun", "So, next time you ..., try ... You will be surprised."]],
        tip: "Öquvçiga «you» deb murojaat qiling va oxirida uni birorta işga undang." }
    ],
    speaking: [
      { t: "1.1. Qisqa savol", n: "30 soniya, 3–4 gap", s: [
        ["Javob", "Yes, I do. / I live in ... / My favourite ... is ..."],
        ["Sabab", "That's because ... / The reason is that ..."],
        ["Misol", "For example, last week I ..."],
        ["Yakun", "So I really enjoy it. / But I'd like to change that."]],
        tip: "«Yes» deb töxtab qolmang. Har doim bitta sabab va bitta misol qöşing." },
      { t: "1.2. Ikki rasm", n: "har bir savolga 30 soniya", s: [
        ["Umumiy", "Both pictures show people who are ..."],
        ["Birinçi rasm", "In the first picture I can see ... They seem to be ..."],
        ["Farqi", "In the second picture, on the other hand, ..."],
        ["Fikr", "Personally, I would prefer ..., because ..."]],
        tip: "Aniq bilmasangiz, taxmin qiling: They might be ..., It looks as if ..." },
      { t: "2. Uzun javob", n: "1 daqiqa öylaş, 2 daqiqa gapiriş", s: [
        ["Kiriş", "I'd like to tell you about a time when ..."],
        ["Qaçon, qayerda", "It happened two years ago, when I was ..."],
        ["Nima böldi", "First ... Then ... In the end ..."],
        ["His", "I felt ..., because I had never ... before."],
        ["Umumiy savol", "As for the last question, I think people ... because ..."],
        ["Yakun", "Looking back, I'm glad that ..."]],
        tip: "Öylaş vaqtida gap emas, 5–6 ta kalit söz yozing. Uçala savolga ham javob bering." },
      { t: "3. Tarafdor va qarşi", n: "1 daqiqa öylaş, 2 daqiqa gapiriş", s: [
        ["Mavzu", "The question is whether ... People have different opinions about this."],
        ["Tarafdor", "On the one hand, ... One reason is that ... Another point is that ..."],
        ["Qarşi", "On the other hand, ... Those who disagree say that ..."],
        ["Taqqoslaş", "Although ..., I find the argument about ... stronger."],
        ["Öz fikrim", "Taking everything into account, I believe that ..."]],
        tip: "Berilgan dalillarni öqib bermang: har biriga öz misolingizni qöşing." }
    ],
    listening: {
      L1: "Birinçi sözga quloq soling: When, How long, Would you. Javob savol turiga mos bölsin. Savoldagi söz takrorlangan variant köpinça tuzoq.",
      L2: "Tinglaşdan oldin böş joyga nima kerakligini aniqlang: son, kun, narsa. Matndagi aynan şu sözni yozing. Avval aytilib, keyin tuzatilgan ma'lumotga ehtiyot böling: not on Tuesday, but on Thursday.",
      L3: "Avval 6 ta gapni öqib, kalit sözini belgilang. Sözlovçi aynan şu sözni aytmaydi, ma'nosini aytadi. Birinçi tinglaşda taxmin qiling, ikkinçisida tekşiring.",
      L4: "Nomlar matndagi tartibda keladi. Variantlar boşqa sözlar bilan yozilgan: free time → holidays and sick days. Ortiqça variantlar ham matnda tilga olinişi mumkin.",
      L5: "Savolni oldin öqing: Why, What will he do next. «But, actually, in the end» dan keyingi gapda köpinça javob böladi.",
      L6: "Ma'ruzada javoblar tartib bilan keladi. Bittasini ötkazib yuborsangiz, keyingisiga öting, ikkinçi tinglaşda qaytasiz. Imlo xatosi javobni notöğri qiladi."
    },
    reading: {
      R1: "Taxminan 8 daqiqa. Böş joy atrofiga qarang: predlog (at, for), boğlovçi (because, who), artikl yoki yordamçi fe'l kerakmi? Oxirida gapni töliq öqib köring.",
      R2: "Taxminan 9 daqiqa. Avval gaplarni, keyin e'lonlarni öqing. Bir xil söz emas, bir xil ma'no qidiring. Aniq bilganlaringizdan boşlang.",
      R3: "Taxminan 12 daqiqa. Har paragrafning birinçi va oxirgi gapini öqing. Sarlavha butun paragrafga mos bölsin, bitta detalga emas.",
      R4: "Taxminan 16 daqiqa. Savollar matn tartibida keladi. True: matnda bor. False: matn aksini aytadi. Not given: matnda bu haqda gap yöq. Öz bilimingizga tayanmang.",
      R5: "Taxminan 15 daqiqa. Böş joyga matndagi sözni özgartirmasdan yozing. Oxirgi savollar köpinça muallif maqsadi haqida: butun paragrafni öylang."
    }
  };
})();

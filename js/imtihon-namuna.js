/* Yozma iş namunalari, sinov uçun 3 ta alohida mavzu va tayyor strukturalar (imtihon-topshiriq.js dan keyin yuklanadi) */
(function () {
  var W = EXAM_TASKS.writing;

  // Faqat sinovda çiqadigan mavzular (8, 9, 10)
  W.push(
    { mock: 1, t: "Yozgi iş",
      ctx: "You applied for a summer job at a children's camp. You received this email:\n\nDear applicant,\nThank you for your interest in our camp. Unfortunately we have to start two weeks earlier than planned, on 25 May, and we can only pay 80% of the salary for the first month. Please let us know if you are still interested.\nCamp Director",
      a: "Write an email to a friend who also applied for this job. Write about your feelings and what you are going to do.",
      b: "Write an email to the camp director. Explain your situation and suggest a solution.",
      c: "You are taking part in an online discussion: \"Every student should have a part-time job.\" Do you agree? Post your response, giving reasons and examples." },
    { mock: 1, t: "Mahalladagi böş joy",
      ctx: "You live in a block of flats. You received this letter:\n\nDear residents,\nThe city is going to build a car park on the empty land behind your building. The work will start in spring and will take about six months. If you have any comments, please send them to us.\nCity Council",
      a: "Write an email to a neighbour who is away on holiday. Tell him or her the news and say how you feel.",
      b: "Write an email to the City Council. Give your opinion and suggest a different use for the land.",
      c: "Write an article for an online magazine: \"What makes a neighbourhood a good place to live?\"" },
    { mock: 1, t: "Kurs bekor qilindi",
      ctx: "You paid for a weekend photography course. You received this email:\n\nDear student,\nOur photography teacher is ill, so the course will be led by one of his students. The programme will be shorter, but you will receive the same certificate. We are sorry for the change.\nArt School",
      a: "Write an email to a friend who has booked the same course. Tell him or her your opinion and what you plan to do.",
      b: "Write an email to the Art School. Express your dissatisfaction and say what you would like them to do.",
      c: "You are taking part in an online discussion: \"Experience is more important than certificates.\" What is your opinion? Post your response." }
  );

  W[1].m = [
    "Hi Nodira,\n\nHave you read the email about the canteen? No meat from September! I'm not happy at all, because I'm always hungry after sport. I'm going to bring my own lunch from home. Shall we eat together in the park when it's warm? Tell me what you think.\n\nLove,\nMalika",
    "Dear Sir or Madam,\n\nI am writing in response to your email about the changes in the university canteen. I understand that you care about our health and the environment, and I support this aim. However, I am not sure that selling only vegetarian food is the right way to achieve it.\n\nMany students spend the whole day at the university, and some of them do a lot of sport. If they cannot find the food they need, they will simply go to the fast food restaurant across the road, which is much less healthy.\n\nI would like to suggest a compromise. You could introduce two vegetarian days a week and offer a wider choice of salads on the other days. In addition, it would be useful to ask students which dishes they prefer.\n\nI hope you will consider my suggestions.\n\nYours faithfully,\nMalika Yusupova",
    "Is it possible to eat well when you are busy?\n\nWe all know that feeling. It is two o'clock, you have not eaten since breakfast, and the only thing nearby is a chocolate machine. Is healthy eating only for people with a lot of free time? I do not think so.\n\nThe secret is planning. On Sunday evening I spend one hour in the kitchen. I cook a large pot of soup, boil some eggs and wash vegetables for the next few days. As a result, my lunch is ready in five minutes, and I save money as well.\n\nSecondly, keep good food close to you. If there are nuts and apples in your bag, you are less likely to buy biscuits. A friend of mine, who works as a nurse, always carries a small box of dried fruit. She says it has saved her during many long nights.\n\nFinally, do not try to be perfect. One pizza a week will not ruin your health, whereas strict rules usually fail after ten days.\n\nTo sum up, eating well is not a question of time but of habit. Start with one change this week, and you will soon notice the difference."
  ];
  W[2].m = [
    "Hi Bobur,\n\nBad news! From the first of March our bus won't stop at the hospital any more. The new stop is ten minutes away. I'm really worried about Grandma, because she can't walk that far. I'm going to write to the company today. Could you write to them too?\n\nBest,\nDilshod",
    "Dear Sir or Madam,\n\nI am writing about your plan to move the hospital stop of bus number 8. I use this bus twice a week, and I am very concerned about the change.\n\nI understand that you want to make the journey faster. However, most of the passengers who get off at the hospital are elderly people, patients or parents with small children. For them a ten-minute walk is not a small matter, especially in winter, when the pavements are covered with ice.\n\nMay I suggest a different solution? The bus could stop at the hospital only between eight in the morning and six in the evening, when patients have appointments. Alternatively, you could provide a small minibus from the new stop.\n\nI would be grateful if you could discuss this problem with the hospital before 1 March.\n\nYours faithfully,\nDilshod Rahimov",
    "This is an interesting question, and my answer is \"yes, but not for everybody\".\n\nThe advantages of free transport are clear. If buses cost nothing, more people will leave their cars at home. Consequently, there will be fewer traffic jams and the air will be cleaner. It would also help families with low incomes. In Tallinn, the capital of Estonia, residents have travelled free of charge since 2013, and many of them say that they now go out more often.\n\nHowever, nothing is really free. Somebody has to pay the drivers and repair the buses. If the city loses the money from tickets, it may have to raise taxes or buy fewer new buses. In my opinion, people do not choose the car because of the price of a ticket. They choose it because the bus is late, dirty or full.\n\nFor this reason, I would make transport free only for children, students and elderly people. The rest of us should pay a fair price, and the city should use this money to improve the service. A bus that comes every five minutes is, after all, more attractive than a free bus that never comes."
  ];
  W[3].m = [
    "Hi Kamola,\n\nDid you see the email? Mrs Green is leaving and our lessons will be online! I'm so sad. I learn much better in a real classroom, and my internet is terrible. I think I'll ask for some of my money back. What about you? Call me tonight.\n\nHugs,\nSevara",
    "Dear Director,\n\nI am writing in response to your email about the change to online lessons. First of all, I would like to thank Mrs Green for her work. She is an excellent teacher, and we will miss her.\n\nI must say, however, that I am not satisfied with the new plan. I chose your school because I wanted to practise speaking with other people in a classroom. In my experience, students speak much less in online lessons. Moreover, the school will no longer need a room or electricity for our group, so it is difficult to understand why the price will stay the same.\n\nI would like to ask you to find a new teacher who can work with us in person. If this is not possible, please consider reducing the price by at least 30%.\n\nI look forward to your reply.\n\nYours faithfully,\nSevara Aliyeva",
    "What I have learned about studying online\n\nTwo years ago I thought that online courses were for lazy people. Then I had to take one myself, and I was completely wrong.\n\nThe biggest advantage is freedom. I could watch a lesson at six in the morning or at midnight, and I could listen to a difficult explanation three times without feeling embarrassed. I also saved almost two hours a day, because I did not have to travel.\n\nUnfortunately, freedom is also the biggest problem. Nobody notices if you are not there. In the first month I missed five lessons, and I told myself that I would watch them later. Of course, I never did. What is more, I missed the other students. A small picture on a screen cannot replace a conversation over tea.\n\nIf you are planning to study online, here is my advice. Choose a fixed time and write it in your calendar. Put your phone in another room. Most importantly, find a partner and speak to him or her at least once a week.\n\nOnline learning works, but only if you do. It gives you a door; you still have to walk through it."
  ];
  W[4].m = [
    "Hi Jasur,\n\nHow's the beach? You won't believe this. There's no restaurant party this year! We're going to clean the park and plant trees instead. At first I was disappointed, but now I quite like the idea. Bring some old shoes back with you! Are you going to come?\n\nSee you soon,\nRustam",
    "Dear Mrs Karimova,\n\nI am writing to thank you for your email about this year's New Year event. I think that planting trees is an excellent idea. We work in the same building every day, but we rarely do something useful together.\n\nI would like to make a few suggestions. Firstly, December can be very cold, so it might be better to move the event to the end of March, when trees have a greater chance of surviving. Secondly, some colleagues have health problems and cannot do physical work. They could prepare hot drinks or take photographs. Finally, it would be nice to invite our families, as children enjoy such activities.\n\nI would also be happy to help with the organisation. For example, I could contact the park and ask what kind of trees they need.\n\nI look forward to hearing your opinion.\n\nYours sincerely,\nRustam Saidov",
    "I hear this sentence quite often, usually from people who are over fifty. I understand why they say it, but I cannot agree.\n\nIt is true that some young people drop litter or write on walls. However, some adults do the same, and nobody says that a whole generation is bad. We notice a broken bench immediately, whereas we rarely notice the people who repaired it.\n\nLet me give you an example from my own city. Last spring a group of students created a page where anybody could post a photo of a dirty place. Every Sunday they chose one photo and cleaned that place together. In the beginning there were six of them. By the summer there were more than two hundred, and most of them were under twenty-five.\n\nThe real difference is that young people care in a different way. They may not come to official meetings, because they find them boring, but they organise things quickly on their phones.\n\nTherefore, instead of complaining, the older generation should ask young people what they need. Give them some tools and a little trust, and you will be surprised by the result."
  ];
  W[5].m = [
    "Hi Lola,\n\nHow are you and the kids? I've just read some sad news. The library wants to turn the children's room into a café! I'm really upset, because I know your boys love that place. I'm going to write to the director. Would you like to sign the letter with me?\n\nLove,\nAnora",
    "Dear Sir or Madam,\n\nI am writing about your idea of turning the children's reading room into a café. I have been a reader at your library for more than ten years, so this question is important to me.\n\nI understand that the library needs money. Nevertheless, I believe that this plan would be a mistake. The children's room is the only free place in our district where small children can spend a rainy afternoon. Parents with pushchairs will find it difficult to reach the second floor.\n\nThere are other ways to earn money. You could open a small coffee corner in the entrance hall, which is usually empty. In addition, you could rent the reading hall to language clubs in the evenings or sell old books once a month.\n\nI hope that you will think again before making a decision.\n\nYours faithfully,\nAnora Tosheva",
    "Do we still need libraries in the age of the internet?\n\nA few weeks ago my nephew asked me what a library was for. \"Everything is on my phone,\" he said. It was a fair question.\n\nIt is true that we no longer need a library in order to find a fact. A search engine is faster than any catalogue. But information is not the same as knowledge. Online we usually find what we are looking for. In a library we find what we were not looking for, and that is often more valuable.\n\nMoreover, a library is one of the last places where nobody wants to sell you anything. You can sit there all day without buying a coffee. Students who live in crowded flats can study in peace, and elderly people can read a newspaper and talk to somebody.\n\nOf course, libraries have to change. They should offer computers, courses and longer opening hours.\n\nIn conclusion, we need libraries more than ever, although not for the same reasons as before. I took my nephew to ours last Saturday. He borrowed four books and forgot his phone on the table."
  ];
  W[6].m = [
    "Hi Timur,\n\nGuess what? From next week we can't bring our phones to school at all! If they find one, they'll keep it until the end of the month. I'm so angry. How will I call my mum after training? Do you have a rule like this at your school?\n\nBye for now,\nAkmal",
    "Dear Mr Brown,\n\nI am writing in response to your email about the new rule on mobile phones. I agree that phones often disturb lessons, and I understand why you want to do something about it. However, I believe that the rule is too strict.\n\nMany pupils live far from the school and travel home alone. Their parents need to be able to contact them, especially in winter, when it gets dark early. Furthermore, some teachers ask us to use our phones for translations or short tests.\n\nI would like to suggest a different version of the rule. Pupils could leave their phones in a box at the beginning of each lesson and take them back at the end. If somebody breaks the rule, the phone could be kept until the evening, not for a whole month.\n\nThank you for considering my opinion.\n\nYours sincerely,\nAkmal Nazarov",
    "I have heard this opinion many times, mostly from teachers, and I think it is only half true.\n\nTechnology can certainly make us lazy. When I was at school, some of my classmates copied their essays from the internet and did not even change the title. Now there are programs that can write a whole text in ten seconds. If a student uses them instead of thinking, he or she will learn nothing.\n\nOn the other hand, the same tools can make a student work harder. Thanks to my phone I listen to English podcasts on the bus, look up new words at once and talk to a friend in Canada every week. My parents did not have such opportunities.\n\nSo what is the difference? In my view, it is the task and not the tool. If a teacher asks for a list of facts, students will copy it. If the teacher asks for their own opinion or for an interview with their grandparents, copying becomes impossible.\n\nTo conclude, technology does not make students lazy. It simply shows which of them were not interested in the first place."
  ];
  W[7].m = [
    "Hi Farrukh,\n\nI've got terrible news. Our trip to the mountains has been cancelled because not enough people booked. And they won't give our money back! I'm furious. I'm writing to the manager now. Why don't we rent a car and go on our own? Let me know.\n\nCheers,\nOtabek",
    "Dear Sir or Madam,\n\nI am writing to complain about the cancellation of the five-day trip to the mountains on 10 June. I booked it for two people in April and paid the full price.\n\nI was very disappointed to receive your email. My friend and I have already asked for our holidays, and it is impossible for us to change the dates. I was even more surprised to read that you cannot return our money. It was your company, and not the customers, that cancelled the trip.\n\nI therefore expect a full refund within the next two weeks. If you are not able to do this, I will have to contact the consumer protection office.\n\nI hope that we can solve this problem quickly. Please find a copy of my receipt attached. I look forward to hearing from you.\n\nYours faithfully,\nOtabek Ismoilov",
    "Why everyone should see their own country before going abroad\n\nLast summer a tourist from Japan asked me about a famous fortress. She had travelled seven thousand kilometres to see it. I live two hours away, and I had to admit that I had never been there.\n\nMany of us are like that. We save money for years in order to see Paris or Istanbul, while we know almost nothing about the places behind our own mountains. That is a pity, for several reasons.\n\nFirst of all, it is cheaper. You do not need a visa or an expensive flight, so you can go for a weekend. Secondly, you speak the language. In a small village an old man told me stories for a whole evening, and no guidebook could have given me that. Finally, your money helps local families, who offer rooms and home-made food.\n\nI am not saying that foreign countries are not worth visiting. On the contrary, you will enjoy them more when you have something to compare them with.\n\nSo open a map tonight, choose a place you have never heard of, and go. The fortress, by the way, was magnificent."
  ];
  W[8].m = [
    "Hi Diyor,\n\nDid you get the email from the camp too? They want us to start on 25 May, but my last exam is on the 28th! And less money as well. I'm disappointed, but I still want the job. I'll ask if I can start a few days later. What are you going to do?\n\nBest,\nShahzod",
    "Dear Sir or Madam,\n\nThank you for your email about the summer job at your camp. I am still very interested in the position, because I enjoy working with children and I have already helped at two school camps.\n\nUnfortunately, the new date causes a problem for me. I am a university student, and my last exam is on 28 May. I would therefore not be able to start before 29 May. I am also a little concerned about the lower salary in the first month, as I have to pay for my journey to the camp.\n\nI would like to suggest the following solution. I could start on 29 May and work one extra week at the end of the season. In return, perhaps you could cover my travel costs.\n\nI hope that we can find an agreement. I look forward to hearing from you.\n\nYours faithfully,\nShahzod Umarov",
    "I agree that a part-time job can be very useful, but I do not think that every student should have one.\n\nLet me begin with the advantages. A job teaches things that no university can teach. When I worked in a small café, I learned how to stay calm with difficult customers and how to plan my time. Besides, earning your own money makes you more independent.\n\nHowever, students are different, and so are their courses. A future doctor who has lectures from eight to six and then studies until midnight has no time left for work. If such a student takes a job, both the marks and the health may suffer. A friend of mine worked four nights a week, failed two exams and finally had to repeat the year.\n\nIn my opinion, the best time to work is during the summer or for a few hours at the weekend. Universities could also help by offering short jobs that are connected with the subject.\n\nTo sum up, work experience is valuable, but it should support your studies and not replace them. Everyone has to find his or her own balance."
  ];
  W[9].m = [
    "Hi Gulnora,\n\nI hope you're having a great time! I'm afraid I have bad news. The city wants to build a car park behind our building. Six months of noise! I'm really annoyed, because the children play there every day. I'm collecting signatures. Can I add your name?\n\nTake care,\nZarina",
    "Dear Sir or Madam,\n\nI am writing in response to your letter about the new car park behind our building. I have lived here for eight years.\n\nI realise that there are not enough parking places in the city. Nevertheless, I do not think that this is the right location. The land you describe as empty is used every day. Children play football there, and older people meet under the trees in the evening. A car park would bring noise and dirty air right under our windows.\n\nI would like to propose another idea. The land could become a small garden with benches and a playground. Many residents, including me, are ready to help with the work. Cars could use the space near the old factory, which is only 300 metres away.\n\nI would be grateful if you could organise a meeting with the residents.\n\nYours faithfully,\nZarina Qodirova",
    "What makes a neighbourhood a good place to live?\n\nWhen people look for a new flat, they usually ask about the price, the size and the kitchen. They rarely ask the most important question: what is it like outside the door?\n\nIn my experience, a good neighbourhood has three things. The first one is safety. I do not mean cameras and high walls, but streets with good lighting where you know the faces of the people you meet. Where neighbours say hello to each other, strangers behave better too.\n\nThe second thing is distance. If you can reach a shop, a school and a park on foot, you save hours every week. My sister lives in a beautiful house in the suburbs, but she needs a car even to buy bread.\n\nThe third thing is a place where people can be together. It does not have to be expensive. In our district somebody put a long table under a tree, and now half of the building drinks tea there on summer evenings.\n\nSo, before you sign a contract, take a walk around the area at seven in the evening. Look at the people, not at the houses."
  ];
  W[10].m = [
    "Hi Madina,\n\nHave you seen the email about our photography course? A student is going to teach us instead of Mr Bell! And it'll be shorter, too. That's not what we paid for. I'm going to ask for my money back. Do you want to do the same? Text me!\n\nKisses,\nNigora",
    "Dear Sir or Madam,\n\nI am writing about the weekend photography course for which I paid last month. I was sorry to hear that the teacher is ill, and I hope he will recover soon.\n\nHowever, I am not satisfied with the solution you have offered. I chose this course because of Mr Bell, whose work I have admired for years. I am sure that his student is talented, but it is not the same. In addition, the programme will be shorter, although the price has not changed. A certificate is not important to me; I wanted to learn from a professional.\n\nI would like you to move the course to a later date, when Mr Bell can teach again. If this is not possible, I would like to receive a full refund.\n\nPlease let me know your decision by the end of the week.\n\nYours faithfully,\nNigora Hamidova",
    "Imagine that you need an operation. Would you choose a doctor with twenty years of experience or a doctor with twenty certificates on the wall? Most of us would choose the first one, and yet the question is not as simple as it seems.\n\nExperience certainly teaches us things that we cannot find in books. My uncle repairs cars. He never studied engineering, but he can hear what is wrong with an engine before he opens it. When a young man with an excellent diploma came to work for him, he needed a whole year to learn the same skill.\n\nOn the other hand, certificates have an important function. An employer who receives two hundred applications cannot talk to everybody. A diploma shows that a person has reached a certain level and is able to finish what he or she has started.\n\nIn my view, the two belong together. A certificate opens the door, whereas experience decides whether you can stay in the room. For this reason, universities should offer more practical training, and companies should be willing to test people instead of only reading their papers."
  ];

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

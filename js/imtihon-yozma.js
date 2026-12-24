/* WRITING: 11 vaziyat, har biriga uçta matn va namuna javob. Mavzular oçiq tayyorlov kanallarida
   xabar qilingan savollardan olingan, topşiriq va javoblar şu sayt uçun qayta yozilgan.
   d — xabar qilingan payt. Oxirgi uçtasi (mock) faqat sinovda çiqadi. */
(function () {
  var DISC = 'You are taking part in an online discussion. The question is: ', END = ' Post your response, giving reasons and examples.';
  EXAM_TASKS.writing = [
{ t: "Sport zali va uy taomi", d: "2025-oktyabr, 2026-dekabr",
  ctx: "You are a member of a sports club. You received this email from the club:\n\nDear members,\nFrom next month the club will be closed on weekends, because few people come on Saturdays and Sundays. We are also planning to raise the monthly price by 20%. Please tell us what you think.\nThe Manager",
  a: "Write an email to your friend, who is also a member of the club. Write about your feelings and what you are going to do.",
  b: "Write an email to the manager. Write about your feelings and suggest what the club could do instead.",
  c: DISC + "“Is it better to eat home-made food or to eat in restaurants?”" + END,
  m: [`Hi Sam,

Have you seen the email from the club? I can't believe they want to close at weekends! It's the only time I'm free. And a higher price as well? I'm going to write to the manager tonight. If nothing changes, I'll look for another gym. Do you want to come with me?

Best,
Aziz`, `Dear Sir or Madam,

I am writing in response to your email about the changes at the club. I have been a member for three years, and I was disappointed to read that you are planning to close at weekends.

Like many other members, I work from Monday to Friday, so Saturday is the only day when I can train. If the club closes at weekends and becomes more expensive at the same time, I am afraid that a lot of people will leave.

May I suggest another solution? You could open for only four hours on Saturday morning, when most people come. You could also offer a cheaper weekend membership in order to attract new customers.

I would be grateful if you could consider these ideas before making a final decision. I look forward to hearing from you.

Yours faithfully,
Aziz Karimov`, `Both options have their fans, and I understand why. In my opinion, however, home-made food should be the rule and restaurants should be the exception.

The strongest argument for cooking at home is health. When you cook yourself, you know exactly what is on your plate, and you can use less salt, sugar and oil. It is also much cheaper. My family once compared the prices: one dinner in a restaurant cost as much as our food for four days. Finally, cooking together brings people closer.

On the other hand, restaurants have clear advantages too. After a hard day at work, nobody wants to stand in the kitchen for an hour. In addition, eating out allows us to try dishes from other countries, and it is a pleasant way to celebrate a special occasion.

What worries me is that some young people order food every day because it is easy. As a result, they spend too much money and never learn to cook. For this reason, I would recommend a simple balance: cook at home during the week, and go out with your friends once or twice a month. In this way you will enjoy both.`] },

{ t: "Oşxona menyusi va maktab formasi", d: "2025-oktyabr",
  ctx: "You are a student. You received this email from your university:\n\nDear students,\nFrom September the university canteen will sell only vegetarian food. We believe this is healthier and better for the environment. Please send us your comments.\nStudent Services",
  a: "Write an email to a friend who studies with you. Write about your feelings and what you plan to do about lunch.",
  b: "Write an email to Student Services. Give your opinion and make suggestions.",
  c: DISC + "“Some schools ask pupils to wear a uniform, while others allow them to wear what they like. Is a uniform a good idea?”" + END,
  m: [`Hi Nodira,

Have you read the email about the canteen? No meat from September! I'm not happy at all, because I'm always hungry after sport. I'm going to bring my own lunch from home. Shall we eat together in the park when it's warm? Tell me what you think.

Love,
Malika`, `Dear Sir or Madam,

I am writing in response to your email about the changes in the university canteen. I understand that you care about our health and the environment, and I support this aim. However, I am not sure that selling only vegetarian food is the right way to achieve it.

Many students spend the whole day at the university, and some of them do a lot of sport. If they cannot find the food they need, they will simply go to the fast food restaurant across the road, which is much less healthy.

I would like to suggest a compromise. You could introduce two vegetarian days a week and offer a wider choice of salads on the other days. In addition, it would be useful to ask students which dishes they prefer.

I hope you will consider my suggestions.

Yours faithfully,
Malika Yusupova`, `I wore a uniform for eleven years, and I complained about it almost every morning. Now that I have finished school, I have changed my mind. In my view, a uniform is a good idea, as long as it is comfortable and not too expensive.

The main reason is equality. Children notice everything, especially brands. When all pupils wear the same clothes, nobody is laughed at because his or her parents earn less. Moreover, a uniform saves time. You do not have to think about what to wear, so mornings are calmer.

Of course, there are arguments against it. Teenagers want to express their personality, and clothes are one way to do this. Some uniforms are also badly made: too hot in summer and too thin in winter. If a family has four children, buying several sets can be a serious problem.

I believe that these difficulties can be solved. Schools could ask pupils to help choose the design, and they could allow a free day once a week. Families with low incomes should receive the uniform for free. Personality, after all, is not only about clothes. It can be shown in ideas, music and sport as well.`] },

{ t: "Avtobus yönalişi va plastik", d: "2025-oktyabr, 2026-yanvar",
  ctx: "You live in a small town. You received this message from the transport company:\n\nDear passengers,\nFrom 1 March bus number 8 will no longer stop at the hospital. The new stop will be ten minutes away on foot. This will make the journey faster for most people.\nCity Transport",
  a: "Write an email to your cousin, who uses the same bus. Tell him or her the news and say how you feel.",
  b: "Write an email to City Transport. Explain what problems this will cause and suggest a solution.",
  c: DISC + "“What problems does plastic pollution cause, and how can we solve them?”" + END,
  m: [`Hi Bobur,

Bad news! From the first of March our bus won't stop at the hospital any more. The new stop is ten minutes away. I'm really worried about Grandma, because she can't walk that far. I'm going to write to the company today. Could you write to them too?

Best,
Dilshod`, `Dear Sir or Madam,

I am writing about your plan to move the hospital stop of bus number 8. I use this bus twice a week, and I am very concerned about the change.

I understand that you want to make the journey faster. However, most of the passengers who get off at the hospital are elderly people, patients or parents with small children. For them a ten-minute walk is not a small matter, especially in winter, when the pavements are covered with ice.

May I suggest a different solution? The bus could stop at the hospital only between eight in the morning and six in the evening, when patients have appointments. Alternatively, you could provide a small minibus from the new stop.

I would be grateful if you could discuss this problem with the hospital before 1 March.

Yours faithfully,
Dilshod Rahimov`, `Last weekend my friends and I had a picnic by the river. Before we could sit down, we had to collect two bags of plastic bottles left by other people. This is a small example of a very big problem.

Plastic is dangerous because it does not disappear. A bag that we use for ten minutes can stay in nature for hundreds of years. Animals eat small pieces of it and die, and fish carry the same plastic back to our plates. It also blocks rivers and drains, which can cause floods in cities.

What can be done? First of all, governments should make companies responsible for their packaging. In some countries you pay a little more for a bottle and get the money back when you return it, and as a result most bottles are recycled. Shops could also stop giving away free bags.

However, we cannot leave everything to the government. Each of us can carry a cloth bag, refill a water bottle and say no to plastic cups. If a million people do this, the difference will be enormous. I have not bought bottled water for a year.`] },

{ t: "Dars vaqti özgardi va sun'iy intellekt", d: "2026-dekabr",
  ctx: "You are studying English at a language centre. You received this email:\n\nDear students,\nFrom next month your lessons will start at 7.30 in the morning instead of 6.30 in the evening, because your teacher will only be able to work in the mornings. The lessons will also be online. The price will stay the same. If you do not agree, please write to us.\nThe Language Centre",
  a: "Write an email to a classmate. Write about your feelings and what the centre should do.",
  b: "Write an email to the language centre. Write about your feelings and say what they should do.",
  c: DISC + "“Some people think that artificial intelligence is the fastest way to find information. Others say that it makes students lazy. What do you think?”" + END,
  m: [`Hi Kamola,

Did you see the email from the centre? Lessons at 7.30 in the morning, and online! I'm really upset, because I start work at eight. They should find another teacher for the evening group. I'm going to write to them today. Will you write too? Let me know!

Best,
Jasur`, `Dear Sir or Madam,

I am writing in response to your email about the new timetable. I have been studying at your centre for six months, and I have been very satisfied with my lessons so far. Unfortunately, I cannot accept these changes.

First of all, I work from eight o'clock, so it is impossible for me to study at 7.30 in the morning. Most students in our group are in the same situation. Secondly, I chose your centre because I wanted to practise speaking with other people, and this is much more difficult online.

I understand that our teacher can only work in the mornings. However, could you find another teacher for the evening group? If this is not possible, I believe that online lessons should cost less, and that students who leave should get their money back.

I look forward to your reply.

Yours faithfully,
Jasur Aliyev`, `I use artificial intelligence almost every day, so I can see both sides of this question.

There is no doubt that it is fast. In the past I had to open ten websites to understand a grammar rule. Now I ask one question and receive a clear explanation with examples in a few seconds. It is also patient: I can ask the same thing five times, and nobody laughs at me. For students who cannot afford a private teacher, this is a great opportunity.

Nevertheless, the danger is real. One of my classmates lets a program write all his essays. His marks were excellent until the exam, when he had to write by himself and could not finish a single paragraph. If a machine does the thinking, the brain does not get any training. What is more, these programs sometimes make mistakes.

In my opinion, the problem is not the technology but the way we use it. I have a simple rule: first I try to do the task myself, and only then do I ask for help or corrections. Teachers should show students how to work like this instead of forbidding these tools completely.`] },

{ t: "Kir yuviş maşinasi va eski kiyim", d: "2026-dekabr",
  ctx: "You live in a block of flats. You received this letter:\n\nDear residents,\nAs you know, the washing machine in our laundry room is old and very noisy, and several neighbours have complained about it. One wash will still cost $2, but from next month all this money will be saved for a new machine. We will replace the old one when we have collected enough. If you have any comments, please write to us.\nBuilding Management",
  a: "Write a letter to a friend who lives in the same building. Tell him or her what you think about the decision.",
  b: "Write a letter to the building management. Give your opinion about the decision and suggest what else could be done.",
  c: DISC + "“Is it better to buy second-hand clothes and other used things, or to buy new ones?”" + END,
  m: [`Hi Timur,

Have you read the letter about the washing machine? I'm glad they want to buy a new one, but it'll take ages to collect the money! I can hear that terrible noise every evening. I think each flat should pay a little now. What do you think? Come round for tea tonight!

Lola`, `Dear Sir or Madam,

I am writing about your letter concerning the washing machine in the laundry room. I live on the first floor, just above it, so this question is very important to me.

I am pleased that you are planning to buy a new machine, and I think it is fair to use the money from each wash. However, I am worried about the time. If only ten people use the machine every day, it will take several months to collect enough money. Until then, the noise will continue.

I would like to suggest two ideas. Firstly, every flat could pay a small amount now, so that the machine could be replaced this month. Secondly, the laundry room could be closed after eight in the evening until the new machine arrives.

Thank you for your attention. I hope to hear from you soon.

Yours faithfully,
Lola Ahmedova`, `A few years ago I would never have worn somebody else's jacket. Today half of my wardrobe is second-hand, and I am quite proud of it.

There are two good reasons to buy used things. The first one is the price. I bought a warm winter coat for the price of two pizzas, and it still looks new. The second reason is the environment. The fashion industry uses a huge amount of water, and tonnes of clothes are thrown away every year. If we wear things for longer, fewer new ones have to be produced.

At the same time, I understand people who prefer new clothes. It can take hours to find the right size in a second-hand shop, and you cannot be sure about the quality. Some things, such as shoes, underwear or helmets, should always be bought new for reasons of health and safety.

To sum up, I do not think that we have to choose only one side. My advice is to ask yourself a simple question before you pay: do I really need this? If the answer is yes, look for a used one first. If not, buy a good one and wear it for years.`] },

{ t: "Kutubxona vaqti va böş vaqt", d: "2026-dekabr",
  ctx: "You are a member of the city library. You received this email:\n\nDear member,\nBecause of budget cuts, the library is planning to reduce its opening hours. From next month we will close at 5 p.m. on weekdays and stay closed on Sundays. Many printed books will also be replaced with e-books. Before we make a final decision, we would like to hear your opinion.\nThe Library Director",
  a: "Write an email to a friend. Say how you feel about the changes and what the library should do.",
  b: "Write an email to the library director. Say how you feel about the changes and suggest other solutions.",
  c: DISC + "“Some people prefer to spend their free time with family and friends, while others prefer to be alone. Which is better?”" + END,
  m: [`Hi Shahlo,

Bad news about our library! From next month it's going to close at five, and it won't open on Sundays at all. I'm so disappointed, because I finish work at six. They should open later in the morning instead. I'm writing to the director. Will you help me?

Love,
Umida`, `Dear Director,

Thank you for asking your members for their opinion. I have used the city library every week for five years, and I was sorry to read about your plans.

I understand that you have less money than before. However, if the library closes at five o'clock, people who work or study during the day will not be able to use it at all. As for e-books, they are practical, but many older readers and children still need printed ones.

May I suggest some alternatives? You could open at noon on two or three days and stay open until eight in the evening. You could also ask volunteers to work at the desk on Sundays. I would be happy to help myself. In addition, a small sale of old books could bring in some money.

I hope that you will consider these ideas.

Yours sincerely,
Umida Saidova`, `If you had asked me this question five years ago, I would have said “with friends” without thinking. Now my answer is more complicated.

Spending time with other people has obvious benefits. When we talk and laugh together, we forget about our problems. Family dinners and trips with friends become memories that stay with us for years. Research also shows that people with strong relationships are healthier and live longer.

However, I have learned to enjoy being alone as well. I work with customers all day, and by the evening I am tired of voices. An hour with a book or a quiet walk gives me back my energy. When you are alone, you can listen to your own thoughts, notice your mistakes and make plans. People who are never alone sometimes do not know what they really want.

Therefore, I would not say that one is better than the other. It depends on your character and on the kind of week you have had. The important thing is to choose freely. If you are alone only because nobody calls you, it is time to call somebody yourself.`] },

{ t: "Yoşlar markazi va video öyinlar", d: "2025-dekabr",
  ctx: "You are a member of a youth centre. You received this message:\n\nDear friends,\nWe have received some money to improve our centre, and we need your ideas. What new equipment should we buy? Do you need more space for studying, or for games and relaxing? How can we make the centre more welcoming for new people?\nThe Centre Manager",
  a: "Write a note to a friend who also goes to the centre. Say how you feel about it and what you would change.",
  b: "Write a letter to the manager. Describe the centre as it is now, suggest improvements and explain how they would help.",
  c: DISC + "“Are video games useful or harmful?”" + END,
  m: [`Hi Otabek,

Have you heard? The youth centre has got some money, and they want our ideas! I love that place, but the chairs are awful and there's nowhere quiet to study. I'm going to ask for a study room and a new table tennis table. What would you like? Write to them too!

Sardor`, `Dear Mrs Rahimova,

Thank you for asking us for our ideas. I have been coming to the centre for two years, and I really appreciate the friendly atmosphere.

At the moment, however, there is only one large room for everything. When some people are playing table tennis, it is impossible for others to read or do their homework. The computers are also quite old and slow.

I would like to suggest three improvements. First, the room could be divided into a quiet area and a games area. Second, it would be useful to buy four or five new computers. Finally, you could organise a welcome evening every month, where new members could meet everybody and try different activities.

I believe that these changes would attract more young people and help us to study better.

Yours sincerely,
Sardor Qodirov`, `My parents used to call video games a waste of time. My younger brother calls them his best teacher. I think the truth is somewhere in the middle.

Let me begin with the useful side. Many games require planning, quick reactions and teamwork. My brother learned hundreds of English words because he wanted to understand his favourite game, and he now speaks better than some of his classmates. Games are also a good way to relax after a stressful day, and they help friends who live far apart to stay in touch.

On the other hand, there are real risks. Some teenagers play for six or seven hours without a break. As a result, they sleep badly, stop doing sport and get lower marks. It is also easy to spend a lot of money on things that exist only in the game.

In my opinion, games become harmful only when they replace everything else. Parents should not simply forbid them. It is more effective to agree on a limit, for example one hour a day after homework, and to play together from time to time. Then a game is just another hobby.`] },

{ t: "Sayohat klubi va boşqa madaniyatlar", d: "2025-yanvar, 2025-oktyabr",
  ctx: "You are a member of the travel club at your language centre. You received this email:\n\nDear member,\nWe are planning our trips for next year and would like to know what you think. Which city would you like to visit, and why? What would be the best time for the trip? Would you like to bring your family, or should it be for club members only?\nThe Club Organiser",
  a: "Write an email to a friend who is also in the club. Say which city you would like to visit, when, and with whom.",
  b: "Write an email to the organiser. Suggest a city, explain your choice, and give your opinion about the time and the people.",
  c: "Write an article for an online magazine on this topic: “Is travelling the best way to learn about other cultures, or are books, films and the internet enough?” Give reasons and examples.",
  m: [`Hi Zarina,

Have you answered the email about next year's trip? I'd love to go to Khiva! It's like an open-air museum. April would be perfect, because it isn't too hot. And I think it should be just us, without families. It'll be more fun! Where do you want to go?

Hugs,
Nilufar`, `Dear Organiser,

Thank you for your email about next year's trips. I enjoyed our last journey very much, and I am happy to share my ideas.

I would like to suggest Khiva. It is one of the oldest cities in the region, and the whole centre looks like an open-air museum. In addition, many foreign tourists go there, so it would be an excellent chance to practise our English.

In my opinion, the best time would be the middle of April. The weather is pleasant, and hotels are cheaper than in May. As for families, I think this trip should be for members only, because a small group is easier to organise. Perhaps we could plan a separate family day in summer.

If you need any help with the programme, please let me know.

Yours sincerely,
Nilufar Tosheva`, `Do you need a ticket to understand another culture?

I had read three books about Turkey before I went there. I knew the names of the sultans and the history of every mosque. Then, on my first evening in Istanbul, an old man invited me for tea, and I realised how little I knew.

Travelling teaches us things that no screen can show. You notice how people greet each other, how loudly they speak and what makes them laugh. You also make mistakes, and you remember those lessons for ever. Above all, you meet real people instead of stereotypes.

On the other hand, travelling is not magic. Some tourists spend a week in a hotel, take a hundred photos and learn nothing. Besides, not everybody can afford to go abroad. For these people, books, films and the internet are a wonderful window on the world. Today you can even talk to somebody in Brazil or Japan without leaving your room.

In my opinion, the two ways work best together. Read before you go, so that you know what you are looking at. Then travel, if you can, with open eyes. If you cannot, find a friend online and ask questions.`] },

{ mock: 1, t: "Kovorking va onlayn xarid", d: "2026-noyabr, 2026-dekabr",
  ctx: "You are a student and you often work in a co-working space. You received this email:\n\nDear member,\nFrom next month the study rooms will have new opening hours, from 10 a.m. to 6 p.m., and the price of Wi-Fi will go up to $3. We are also thinking of limiting the use of electricity. What do you think about these changes? Do you have any suggestions?\nThe Management Team",
  a: "Write an email to a friend who also uses the co-working space. Say what you think about the changes and what the managers should do.",
  b: "Write an email to the management team. Give your opinion about the opening hours, the price and the electricity, and suggest improvements.",
  c: DISC + "“Online shopping is convenient, but some people believe that it harms small businesses. What is your opinion?”" + END,
  m: [`Hi Rustam,

Have you seen the news about our co-working space? It'll close at six, and the Wi-Fi will be more expensive! I'm annoyed, because I always study there after lectures. And how can we work without electricity? They should at least stay open until nine. Let's write to them together!

Best,
Anvar`, `Dear Sir or Madam,

I am writing in response to your email about the changes at the co-working space. I am a student, and I come to your study rooms four or five times a week.

I must say that I am worried about the new opening hours. My lectures finish at four, so I would only have two hours to study. I also find it difficult to accept the idea of limiting electricity, since nobody can work without a laptop. As for the Wi-Fi, a price of three dollars is acceptable if the connection becomes faster.

I would like to suggest keeping the rooms open until nine on weekdays and closing them on Sunday instead. You could also offer a cheaper monthly card for students and install lamps that use less energy.

I hope you will take these ideas into account.

Yours faithfully,
Anvar Nazarov`, `Last month I ordered a pair of headphones at midnight, and they were at my door the next day. A week later I noticed that the small electronics shop in my street had closed. These two facts are probably connected.

Online shopping is popular for good reasons. We can compare prices in a few minutes, read reviews and order things that are not sold in our town. For busy parents, disabled people or those who live in villages, it is extremely helpful.

However, small shops find it hard to compete with huge companies. They have to pay rent and salaries, so their prices are higher. When they close, people lose their jobs, and streets become empty. We also lose the advice of a seller who really knows his products.

Nevertheless, I do not think that the internet has to be an enemy. Many small businesses now sell through social media and reach customers in other cities. My aunt, for instance, sells cakes in this way. In my opinion, the government should help such businesses to go online, and we, as customers, should buy from local shops whenever we can, even if it costs a little more.`] },

{ mock: 1, t: "Maktab sayohati va oila vaqti", d: "2025-noyabr, 2025-dekabr",
  ctx: "You are a student at a high school. You received this email:\n\nDear students,\nWe are planning a school trip for next month, and we would love to hear your ideas. Where should we go: to the mountains, to a museum or to an amusement park? What would you like to do there? What problems should we try to avoid?\nThe Trip Organiser",
  a: "Write an email to a friend who is going on the trip. Say how you feel and which place and activities you would choose.",
  b: "Write an email to the organiser. Suggest a place and some activities, and explain which problems should be avoided.",
  c: DISC + "“Families spend less time together than they did in the past. What are the advantages and disadvantages of this?”" + END,
  m: [`Hi Malik,

Guess what! We're going on a school trip next month, and we can choose the place. I'm so excited! I'd like to go to the mountains, because we could hike and make a fire. Two days would be better than one. Which place are you going to choose? Tell me soon!

Davron`, `Dear Mr Yusupov,

Thank you for your email about the school trip. I was very happy to read about it, and I would like to share some ideas.

In my opinion, we should go to the mountains. After months in the classroom, we all need fresh air and exercise. We could walk to a waterfall in the morning, have a picnic, and play team games in the afternoon. In the evening it would be wonderful to sit around a fire and sing.

However, there are a few problems that we should try to avoid. Last year the bus was an hour late, so it would be better to book it early. Some students also forgot their warm clothes. Perhaps you could send everybody a list of things to bring.

I would be glad to help you with the preparation.

Yours sincerely,
Davron Ergashev`, `In my grandmother's house everybody had dinner at the same table at seven o'clock. In my own family, four people often eat at four different times. I think many readers will recognise this picture.

It would be wrong to say that this change has only disadvantages. Parents work longer hours, and thanks to this their children can have a better education. Young people become independent earlier: they learn to cook, plan their day and solve problems on their own. There may also be fewer arguments when everyone has some personal space.

Still, I believe that the disadvantages are more serious. When families do not talk, children take their problems to the internet, where the advice is not always good. Older people feel lonely, although they live with their relatives. Traditions, stories and even recipes are lost, because nobody has time to pass them on.

What can we do? We cannot return to the past, but we can protect a little time. In our home we have started a small tradition: on Friday evening all the phones go into a box, and we cook something together. It is only two hours a week, but it has made us much closer.`] },

{ mock: 1, t: "Kafe fikr söraydi va talabaning işi", d: "2026-dekabr",
  ctx: "You often visit a café near your home. You received this email:\n\nDear guest,\nThank you for visiting us. We would like to know what you think. How fast was the service? Were our staff friendly? Did you like our new menu? Your answers will help us to improve.\nThe Café Manager",
  a: "Write an email to a friend who often goes to the same café. Say what you like and do not like there.",
  b: "Write an email to the manager. Describe your last visit and make some recommendations.",
  c: DISC + "“Should students have a part-time job, or should they only study?”" + END,
  m: [`Hi Feruza,

The café has asked me for my opinion! I'm going to tell them the truth. I love the new cakes, and the waiters are really kind. But we waited forty minutes for our soup last week, remember? They need one more cook. Shall we go there on Friday and check again?

Kisses,
Laylo`, `Dear Sir or Madam,

Thank you for your email. I visit your café almost every week, so I am happy to answer your questions.

My last visit was on Saturday evening. As always, the staff were polite and helpful, and I really enjoyed the new menu, especially the pumpkin soup. Unfortunately, the service was very slow. We had to wait for forty minutes, and nobody explained the reason.

I would like to make two recommendations. First, you may need another cook at weekends, when the café is full. If this is not possible, please tell guests how long they will have to wait. Second, it would be nice to have more dishes without meat, because two of my friends are vegetarians.

I hope my comments will be useful, and I look forward to my next visit.

Yours faithfully,
Laylo Hamidova`, `I have been a student for three years, and for two of them I have worked in a bookshop at weekends. So my answer comes from experience, and it is “yes, but”.

A part-time job gives you more than money. It teaches you to be on time, to speak politely with difficult people and to value every coin. Employers notice this. When my friend applied for her first serious job, they asked more about her work in a café than about her marks.

However, those who say that students should only study have a point as well. A full-time course is already hard work. One of my classmates worked every night in a restaurant, fell asleep in lectures and finally failed two exams. He earned some money, but he lost a year.

When you decide, I think you should consider three things: how many hours you will work, how difficult your course is, and whether the job is connected with your future. If you study medicine, there is probably no time for it. If your timetable is lighter, ten hours a week will do you no harm. In short, a job is good as long as studying comes first.`] }
  ];
})();

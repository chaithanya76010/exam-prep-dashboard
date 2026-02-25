const fs = require('fs');

const newTest = {
  "_id": "rrb_ntpc_paper_01",
  "name": "RRB NTPC Previous Year Paper 01",
  "examType": "Railway",
  "duration": 5400,
  "totalMarks": 100,
  "totalQuestions": 100,
  "questions": [
    {
      "id": 1,
      "text": "Who is good in both Biology and Marathi?",
      "options": [
        "Gita",
        "Kusum",
        "Sameer",
        "Mihir"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 2,
      "text": "Who is good in only Hindi, Marathi and Maths?",
      "options": [
        "Sameer",
        "Rahul",
        "Kusum",
        "Gita"
      ],
      "correct": 1,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 3,
      "text": "Who is good in Maths, Biology and Hindi?",
      "options": [
        "Gita",
        "Rahul",
        "Sameer",
        "Mihir"
      ],
      "correct": 1,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 4,
      "text": "Statement: Hrithik, in spite of his busy schedule, finds time to rest. Conclusions: I. Hrithik is an organized person. II. Rest is the most important thing for a busy person. Decide the right option from below.",
      "options": [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both I and II follow",
        "Neither of them follows"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 5,
      "text": "Which among the following is true for the given numbers?",
      "options": [
        "13/33 < 32/47 < 20/47 < 25/27",
        "13/33 < 20/47 < 25/27 < 32/47",
        "13/33 < 20/47 < 32/47 < 25/27",
        "20/47 < 13/33 < 32/47 < 25/27"
      ],
      "correct": 2,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 6,
      "text": "The colour of solid Iodine is–",
      "options": [
        "White",
        "Colorless",
        "Purplish Grey to Black",
        "Reddish Brown"
      ],
      "correct": 2,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 7,
      "text": "Find the LCM of 25/7, 15/28, 20/21.",
      "options": [
        "300/7",
        "300",
        "320/23",
        "320"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 8,
      "text": "Who was the last emperor of the Mauryan Dynasty?",
      "options": [
        "Chandragupta",
        "Ashoka",
        "Brihadratha",
        "Shatadhanvan"
      ],
      "correct": 2,
      "subject": "History",
      "marks": 1
    },
    {
      "id": 9,
      "text": "X is 5 ft tall and he notices that he casts a shadow that’s 3 ft long. He then measures that the shadow cast by his school building is 30 ft long. How tall is the building?",
      "options": [
        "50 ft",
        "18 ft",
        "90 ft",
        "150 ft"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 10,
      "text": "3 chairs and 2 tables cost Rs. 700 and 5 chairs and 3 tables cost Rs. 1100. What is the cost of 1 chair and 2 tables?",
      "options": [
        "350",
        "400",
        "500",
        "550"
      ],
      "correct": 2,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 11,
      "text": "The LCM of two numbers is 210. If their HCF is 35 and one of the numbers is 105, find the other number.",
      "options": [
        "35",
        "70",
        "105",
        "140"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 12,
      "text": "Working alone, A can do a job in 15 days and B can do the same job in 18 days. In how many days will the job be completed if both work together?",
      "options": [
        "10/3 days",
        "90/11 days",
        "5/36 days",
        "15 days"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 13,
      "text": "In 2015, ___________, a new species of the genus Homo was discovered in the Dinaledi Chamber of the Rising Star cave system, Cradle of Humankind, South Africa.",
      "options": [
        "Homo naledi",
        "Homo erectus",
        "Homo habilis",
        "Homo rudolfensis"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 14,
      "text": "Statement: All hard-working people are successful. Conclusions: I. All successful people are hard-working. II. Only hard work can guarantee success in life. Decide the right option from below.",
      "options": [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both I and II follow",
        "Neither of them follows"
      ],
      "correct": 3,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 15,
      "text": "In a web browser, which of the following is used to save frequently visited websites?",
      "options": [
        "History",
        "Task Manager",
        "Favorites",
        "Save as"
      ],
      "correct": 2,
      "subject": "Computer",
      "marks": 1
    },
    {
      "id": 16,
      "text": "The Khajuraho Group of Monuments is a UNESCO World Heritage Site located in–",
      "options": [
        "Madhya Pradesh",
        "Uttar Pradesh",
        "Uttarakhand",
        "Chattisgarh"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 17,
      "text": "If ‘+’ means ×, ‘–’ means ÷ , ‘×’ means + and ‘÷ ’ means – ; compute the value of the expression: 45–9+4×5",
      "options": [
        "21",
        "25",
        "26",
        "23"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 18,
      "text": "On which lake is the Golden Temple located?",
      "options": [
        "Amrit Sarovar Lake",
        "Golden Lake",
        "Harike Lake",
        "Sukhna Lake"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 19,
      "text": "If three numbers are in the ratio of 1:3:5 and their sum is 10,800. Find the largest of the three numbers.",
      "options": [
        "1200",
        "3600",
        "6000",
        "5400"
      ],
      "correct": 2,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 20,
      "text": "If A = 1 and PAT = 37, then PART =",
      "options": [
        "55",
        "52",
        "51",
        "54"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 21,
      "text": "A positive number exceed its positive square root by 30. Find the number.",
      "options": [
        "16",
        "36",
        "25",
        "49"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 22,
      "text": "A car travels at the speed of 50 km/hr for the first half of the journey and at the speed of 60 km/hr for the second half of the journey. What is the average speed of the car for the entire journey?",
      "options": [
        "54.54 km/hr",
        "36.36 km/hr",
        "50.5 km/hr",
        "45.45 km/hr"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 23,
      "text": "In 2016, who has partnered with ISRO to use space technology for ‘predictive policing’?",
      "options": [
        "Delhi Police",
        "Mumbai Police",
        "Chennai Metropolitan Police",
        "Kolkata Police"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 24,
      "text": "Which of the following technological inventions came first?",
      "options": [
        "Telegraph",
        "Telescope",
        "Telephone",
        "Teletype"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 25,
      "text": "Rita introduced Seema as her mother’s father‘s only son’s daughter. How is Rita related to Seema?",
      "options": [
        "Cousin",
        "Paternal Aunt",
        "Niece",
        "Maternal Aunt"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 26,
      "text": "Which art form was Mrinalini Sarabhai associated with?",
      "options": [
        "Pattachitra",
        "Tanjore Painting",
        "Bharatnatyam",
        "Madhubani Painting"
      ],
      "correct": 2,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 27,
      "text": "INDIA: TIGER USA : ______",
      "options": [
        "UNICORN",
        "BALD EAGLE",
        "TURUL",
        "DRUK"
      ],
      "correct": 1,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 28,
      "text": "The dimensions of a luggage box are 80 cm, 60 cm and 40 cm. How many sq. cm of cloth is required to cover the box?",
      "options": [
        "10400 sq. cm",
        "20800 sq. cm",
        "20400 sq. cm",
        "10200 sq. cm"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 29,
      "text": "The sum of digits of a two-digit number is 10. When the digits are reversed, the number decreases by 54. Find the changed number.",
      "options": [
        "73",
        "28",
        "82",
        "37"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 30,
      "text": "The incomes of A and B are in the ratio of 3:2 and their expenditures are Rs. 14,000 and Rs. 10,000 respectively. If A saves Rs. 4000, then B’s savings will be:",
      "options": [
        "Rs. 4000",
        "Rs. 2000",
        "Rs. 3000",
        "Rs. 5000"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 31,
      "text": "Ganesh said, “Anjali is my paternal grandfather’s only daughter-in law’s only granddaughter”. Ganesh is single and has only one sibling, i.e., an elder sister. How is Ganesh related to Anjali?",
      "options": [
        "Maternal Uncle",
        "Paternal Uncle",
        "Cousin",
        "Nephew"
      ],
      "correct": 2,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 32,
      "text": "Which of the following type of rays does NOT penetrate Earth’s atmosphere?",
      "options": [
        "Visible Light",
        "X-rays",
        "Ultraviolet Rays",
        "Radio Waves"
      ],
      "correct": 0,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 33,
      "text": "Simplify: (2/9 + 3/5)÷ (2/9 + 2/5)",
      "options": [
        "37/28",
        "47/43",
        "43/47",
        "41/47"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 34,
      "text": "The first captain of the Indian Cricket team for One Day International was –",
      "options": [
        "Ajit Wadekar",
        "Sunil Gavaskar",
        "Kapil Dev",
        "C K Nayudu"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 35,
      "text": "The principle of regarding the beliefs, values, and practices of the culture from the viewpoint of that culture itself is called–",
      "options": [
        "Cultural Functionalism",
        "Cultural Relativism",
        "Cultural Independence",
        "Cultural Interdependance"
      ],
      "correct": 1,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 36,
      "text": "Rearrange the following jumbled sentences to make a meaningful one: P: are inhibiting progress Q: they look for creative R: rather than the conventional solution of outsourcing S: solutions to problems that The proper sequence should be:",
      "options": [
        "SRQP",
        "QSPR",
        "PQRS",
        "QRPS"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 37,
      "text": "P is twice as efficient as Q. Q takes 12 days to complete a job. If both of them work together, how much time will they take to complete the job?",
      "options": [
        "6 days",
        "5 days",
        "4 days",
        "3 days"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 38,
      "text": "In January 2016, Indian Defence Minister hoisted the world’s largest tri-colour on the tallest flagpost at–",
      "options": [
        "New Delhi",
        "Jaipur",
        "Ranchi",
        "Leh"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 39,
      "text": "What is the median of the following list of numbers: 5, 3, 6, 9, 11, 19, and 1 ?",
      "options": [
        "5",
        "6",
        "9",
        "11"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 40,
      "text": "A sold a toy to B at a profit of 15%. Later on, B sold it back to A at a profit of 20%, thereby gaining Rs. 552. How much did A pay for the toy originally?",
      "options": [
        "Rs. 2400",
        "Rs. 2560",
        "Rs. 2760",
        "Rs. 2800"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 41,
      "text": "Which of the following is NOT a Greenhouse Gas?",
      "options": [
        "Nitrous Oxide",
        "Methane",
        "Sulphur Hexafluoride",
        "Copper Dioxide"
      ],
      "correct": 3,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 42,
      "text": "On which festival did the Jallianwala Bagh Massacre take place?",
      "options": [
        "Baisakhi",
        "Guru Nanak Jayanti",
        "Diwali",
        "Holi"
      ],
      "correct": 0,
      "subject": "History",
      "marks": 1
    },
    {
      "id": 43,
      "text": "The 2016 World Economic Forum Annual Meeting took place in–",
      "options": [
        "Germany",
        "Switzerland",
        "France",
        "United Kingdom"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 44,
      "text": "Which of the following is NOT a computer virus?",
      "options": [
        "AIDS",
        "Anna Kournikova",
        "Brain",
        "Don"
      ],
      "correct": 0,
      "subject": "Computer",
      "marks": 1
    },
    {
      "id": 45,
      "text": "In the Republic of India, the administrative head of a Union Territory is–",
      "options": [
        "Lieutenant Governor",
        "Governor",
        "President",
        "Prime Minister"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 46,
      "text": "The Jayakwadi Project, which is one of the largest irrigation projects is on the river–",
      "options": [
        "Godavari",
        "Narmada",
        "Krishna",
        "Tapi"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 47,
      "text": "Which of the following is the largest glacier in India?",
      "options": [
        "Gangotri Glacier",
        "Drang Drung Glacier",
        "Siachen Glacier",
        "Shafat Glacier"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 48,
      "text": "Which was the first women’s sport to be introduced in the Olympics?",
      "options": [
        "Gymnastics",
        "Volleyball",
        "Golf",
        "Badminton"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 49,
      "text": "A wire when bent in the form of a square encloses an area of 484 sq. cm. If the same wire is bent in the form of a circle, what is the area enclosed by it?",
      "options": [
        "264 sq. cm",
        "616 sq. cm",
        "488 sq. cm",
        "492 sq. cm"
      ],
      "correct": 1,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 50,
      "text": "What will Rs. 40,000 amount to in 2 years at the rate of 20% p.a., if interest is compounded yearly?",
      "options": [
        "Rs. 48,620",
        "Rs. 58,564",
        "Rs. 57,600",
        "Rs. 60,000"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 51,
      "text": "How long will a sum of money take to double, if it is invested at 9.09% p.a. simple interest?",
      "options": [
        "12 years",
        "14 years",
        "11 years",
        "13 years"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 52,
      "text": "From 1337 to 1453, who were the main combatants in the Hundred Year’s War?",
      "options": [
        "Kingdom of Germany and Kingdom of France",
        "Kingdom of Germany and Kingdom of Italy",
        "Kingdom of France and Kingdom of Spain",
        "Kingdom of England and Kingdom of France"
      ],
      "correct": 0,
      "subject": "History",
      "marks": 1
    },
    {
      "id": 53,
      "text": "A train crosses a stationary object in 10 seconds. What is the length of the train if the speed of the train is 25 m/s?",
      "options": [
        "300 m",
        "250 m",
        "320 m",
        "200 m"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 54,
      "text": "Google, in partnership with the Railway’s telecom wring RailTel, introduced the first public Wi-Fi service at the _________ railway station.",
      "options": [
        "Trivandrum Central",
        "Mumbai Central",
        "Howrah Station",
        "Kanpur Central"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 55,
      "text": "If the pH value of a substance is lower than 7, it would be considered as–",
      "options": [
        "Neutral",
        "Base",
        "Acid",
        "Ion"
      ],
      "correct": 2,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 56,
      "text": "In 2013, the first human liver was grown from stem cells in–",
      "options": [
        "Japan",
        "USA",
        "Germany",
        "France"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 57,
      "text": "Two poles of the height 12 m and 17 m stand vertically upright on a plane ground. If the distance between their feet is 12 m, find the distance between their tops.",
      "options": [
        "11 m",
        "12 m",
        "13 m",
        "14 m"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 58,
      "text": "In which state is the World Heritage Site ‘Basilica of Bom Jesus’ located?",
      "options": [
        "Goa",
        "Andhra Pradesh",
        "Tamil Nadu",
        "Kerala"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 59,
      "text": "If PLUTO = QKVSP, then SATURN=",
      "options": [
        "TZUTSM",
        "TATUTM",
        "TZUTRO",
        "RZUTSO"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 60,
      "text": "If P713 is divisible by 11, find the value of the smallest natural number P?",
      "options": [
        "5",
        "6",
        "7",
        "9"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 61,
      "text": "If ‘+’ means ×, ‘–’ means ÷ , ‘×’ means + and ‘÷ ’ means – ; compute the value of the expression: 15 + 9 × 10÷ 5",
      "options": [
        "140",
        "190",
        "145",
        "130"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 62,
      "text": "Which of the following is NOT a rich source of Calcium?",
      "options": [
        "Cheese",
        "Collard Greens",
        "Figs",
        "Carrots"
      ],
      "correct": 0,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 63,
      "text": "Pointing at a photograph, Ramesh said, “He is Rahul, my brother’s son’s only paternal uncle’s wife’s brother”. How is Rahul related to Ramesh?",
      "options": [
        "Brother-in-law",
        "Brother",
        "Cousin",
        "Son"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 64,
      "text": "Who was the first Indian to become a Nobel Laureate?",
      "options": [
        "Rabindranath Tagore",
        "Mahatma Gandhi",
        "C. V. Raman",
        "Mother Teresa"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 65,
      "text": "OPTHALMOLOGIST : EYE NEPHROLOGIST : ________",
      "options": [
        "NERVOUS SYSTEM",
        "LIVER",
        "KIDNEY",
        "STOMACH"
      ],
      "correct": 2,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 66,
      "text": "Indian born Shiva Ayyadurai is associated with the invention of–",
      "options": [
        "Email",
        "Internet",
        "Keyboard",
        "Mouse"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 67,
      "text": "Statements: A. All boys are monkeys. B. Some plants are monkeys. Conclusions: I. Some monkeys are boys. II. All plants are boys. Decide which of the below conclusions logically follows from the given statements.",
      "options": [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both I and II follow",
        "Neither of them follows"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 68,
      "text": "The average of 11 results is 50. The average of the first 6 results is 49 and that of the last 6 results is 52. What is the 6th result?",
      "options": [
        "48",
        "51",
        "56",
        "49"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 69,
      "text": "5.36 × 3.6 =",
      "options": [
        "19.296",
        "18.946",
        "21.996",
        "20.26"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 70,
      "text": "Compute: (18 + 2 × 3.3) ÷ 0.003",
      "options": [
        "11200",
        "5100",
        "8200",
        "1610"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 71,
      "text": "A ladder 10 m long is leaning against a vertical wall. It makes an angle of 60° with the ground. How far is the foot of the ladder from the wall?",
      "options": [
        "5 m",
        "8.66 m",
        "17.32 m",
        "15 m"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 72,
      "text": "Statement: Sachin Tendulkar was the greatest batsman in Indian Cricket. Conclusions: I. There will be no other batsman greater than Sachin Tendulkar in Indian Cricket. II. Sachin Tendulkar is the greatest batsman in the world. Choose the right option from below",
      "options": [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both I and II follow",
        "Neither of them follows"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 73,
      "text": "In January 2016, the Union Cabinet approved the proposal of the Ministry of Power for amendments in the Tariff Policy with the focus on 4 Es. Which of the following is NOT a part of the 4 Es?",
      "options": [
        "Electricity for all",
        "Environment for sustainable future",
        "Ease of doing business to attract investments",
        "Ensuring affordable electrical goods to all"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 74,
      "text": "CRICKET : PITCH SKATING: ___________",
      "options": [
        "RINK",
        "GROUND",
        "COURT",
        "RING"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 75,
      "text": "Statements: I. Some trees are buildings. II. All buildings are parrots. Decide which of the below conclusions logically follows from the given statements.",
      "options": [
        "All parrots are trees",
        "All parrots are buildings",
        "Some parrots are buildings",
        "No parrot is a tree"
      ],
      "correct": 2,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 76,
      "text": "Re-location of endangered or rare species from their natural habitat to protected areas equipped for their protection and preservation is called–",
      "options": [
        "Ex situ conservation",
        "In situ conservation",
        "Exile conservation",
        "Escaped conservation"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 77,
      "text": "From which country is the ‘Fundamental Duties’ of the Indian Constitution borrowed?",
      "options": [
        "UK",
        "USA",
        "USSR",
        "Australia"
      ],
      "correct": 2,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 78,
      "text": "In India, the highest cricket ground above sea level lies in which state?",
      "options": [
        "Himachal Pradesh",
        "Sikkim",
        "Uttar Pradesh",
        "Assam"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 79,
      "text": "What is the average amount of Bonus per year?",
      "options": [
        "Rs. 17.04 Lakhs",
        "Rs. 17 Lakhs",
        "Rs. 17.4 Lakhs",
        "Rs. 16.8 Lakhs"
      ],
      "correct": 0,
      "subject": "Data Interpretation",
      "marks": 1
    },
    {
      "id": 80,
      "text": "What is the total expenditure of Company Z in the year 2011?",
      "options": [
        "Rs. 897.2 Lakhs",
        "Rs. 827.5 Lakhs",
        "Rs. 885.4 Lakhs",
        "Rs. 727.1 Lakhs"
      ],
      "correct": 0,
      "subject": "Data Interpretation",
      "marks": 1
    },
    {
      "id": 81,
      "text": "What is the expenditure on Fuel and Transport as a percentage of expenditure on Salary for the year 2012?",
      "options": [
        "41.8%",
        "40.1%",
        "43.1%",
        "44.2%"
      ],
      "correct": 0,
      "subject": "Data Interpretation",
      "marks": 1
    },
    {
      "id": 82,
      "text": "The cost of 2 pencil, 4 pens and 8 erasers is Rs. 12 and the cost of 8 pens, 10 pencils and 4 erasers is Rs. 36. How much will 3 pencils, 3 pens and 3 erasers cost?",
      "options": [
        "Rs. 10",
        "Rs. 15",
        "Rs. 12",
        "Rs. 18"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 83,
      "text": "If BEAR = YVZI, then BUILDING =",
      "options": [
        "ATHKCHMF",
        "YFROWRMT",
        "YFSWOSMR",
        "ATHKCHMT"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 84,
      "text": "What is Geotropism?",
      "options": [
        "Growth of plants in response to Gravity",
        "Growth of plants in response to Sunlight",
        "Growth of plants in response to Nutrients",
        "Growth of plants in response to Water"
      ],
      "correct": 0,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 85,
      "text": "If the cost price of 120 articles is equal to the selling price of 80 articles, find the profit percent.",
      "options": [
        "33.33%",
        "40%",
        "50%",
        "60%"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 86,
      "text": "In 2016, ISRO conducted 1st satellite–based warning system trial for Indian Railways in–",
      "options": [
        "Mumbai",
        "Ahmedabad",
        "Kolkata",
        "Delhi"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 87,
      "text": "In 1831, electricity became viable for use in technology when ________ created the electric dynamo.",
      "options": [
        "Benjamin Franklin",
        "Alessandro Volta",
        "Michael Faraday",
        "Thomas Edison"
      ],
      "correct": 2,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 88,
      "text": "If RAILWAY is coded as 24-7-15-18-29-7-31 then how will you code STATION?",
      "options": [
        "25-24-7-24-15-21-19",
        "25-26-7-26-15-21-20",
        "25-24-8-24-15-21-19",
        "25-26-8-26-15-21-20"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 89,
      "text": "Select the correct set of symbols: 64 4 5 8 = 88",
      "options": [
        "x, –, ÷",
        "+ , ÷ , –",
        "+ , – , ÷",
        "÷ , ×, +"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 90,
      "text": "How many students have chosen the Science course?",
      "options": [
        "141",
        "185",
        "113",
        "145"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 91,
      "text": "How many students have chosen Dance course and Science course but not the Arts course?",
      "options": [
        "43",
        "44",
        "12",
        "23"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 92,
      "text": "How many students have chosen Arts course and Science course but not the Dance course?",
      "options": [
        "23",
        "12",
        "35",
        "44"
      ],
      "correct": 0,
      "subject": "Reasoning",
      "marks": 1
    },
    {
      "id": 93,
      "text": "When an object thrown straight upwards gets to the top of its path, its",
      "options": [
        "Velocity is zero and it acceleration is zero",
        "Velocity is zero and its acceleration is about 10 m/s²",
        "Velocity is 10 m/s and its acceleration is zero",
        "Velocity is 10 m/s and its acceleration is about 10 m/s²"
      ],
      "correct": 1,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 94,
      "text": "Select the correct set of symbols: 21 9 13 7 = 195",
      "options": [
        "x, –, ÷",
        "+ , ÷ , –",
        "+ , – , ÷",
        "×, +, –"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 95,
      "text": "Which of the following gases in air is responsible for the discoloration of Brasss?",
      "options": [
        "Hydrogen Sulphide",
        "Carbon Dioxide",
        "Nitrogen",
        "Carbon Monoxide"
      ],
      "correct": 0,
      "subject": "Science",
      "marks": 1
    },
    {
      "id": 96,
      "text": "Choose the one which is different or odd from the following.",
      "options": [
        "Dal Lake",
        "Sambhar Lake",
        "Vembanad Lake",
        "Wular Lake"
      ],
      "correct": 1,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 97,
      "text": "What is the mode of the following list of numbers: 2, 4, 5, 6, 5, 4, 3, 5, 3, 1, and 7?",
      "options": [
        "3",
        "4",
        "5",
        "2"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 98,
      "text": "India’s national motto, Satyameva Jayate (lit. “Truth alone triumphs”), is a mantra from the ancient Indian scripture–",
      "options": [
        "Rigveda",
        "Mundaka Upanishad",
        "Bhagavad Gita",
        "Matsya Purana"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    },
    {
      "id": 99,
      "text": "P bought an article for Rs. 400 and sold it at a profit of 10%. What would have been the increase in the profit percent if it was sold for Rs. 460?",
      "options": [
        "5%",
        "10%",
        "12%",
        "15%"
      ],
      "correct": 0,
      "subject": "Mathematics",
      "marks": 1
    },
    {
      "id": 100,
      "text": "In 2016, ISRO successfully launched its fifth navigation satellite called–",
      "options": [
        "IRNSS 1D",
        "IRNSS 1E",
        "VELOX-C1",
        "TeLEOS-1"
      ],
      "correct": 0,
      "subject": "General Knowledge",
      "marks": 1
    }
  ],
  "createdBy": "507f1f77bcf86cd799439012",
  "createdAt": "2026-02-20T10:00:00.000Z"
};

fs.readFile('mocktests.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  let mocktests;
  try {
    mocktests = JSON.parse(data);
  } catch (parseErr) {
    console.error('Error parsing JSON:', parseErr);
    return;
  }

  mocktests.push(newTest);

  fs.writeFile('mocktests.json', JSON.stringify(mocktests, null, 2), 'utf8', (writeErr) => {
    if (writeErr) {
      console.error('Error writing file:', writeErr);
      return;
    }
    console.log('Successfully added RRB NTPC Previous Year Paper 01 with 100 questions');
  });
});
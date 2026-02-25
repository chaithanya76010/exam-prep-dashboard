const fs = require('fs');

try {
    // Read the mocktests.json file
    const data = fs.readFileSync('mocktests.json', 'utf8');
    const mocktests = JSON.parse(data);

    // Create NTPC Mock Test 2
    const ntpcTest2 = {
        "_id": "rrb_ntpc_2025_2",
        "name": "RRB NTPC Mock Test 2",
        "examType": "Railway",
        "duration": 5400,
        "totalMarks": 204,
        "totalQuestions": 204,
        "questions": [
            {
                "id": 1,
                "text": "What is the capital of Australia?",
                "options": [
                    "Sydney",
                    "Melbourne",
                    "Canberra",
                    "Perth"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 2,
                "text": "Which river is known as the 'Sorrow of Bihar'?",
                "options": [
                    "Ganges",
                    "Kosi",
                    "Son",
                    "Damodar"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 3,
                "text": "What is the chemical formula of ozone?",
                "options": [
                    "O2",
                    "O3",
                    "CO2",
                    "H2O"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 4,
                "text": "Who was the first Prime Minister of India?",
                "options": [
                    "Mahatma Gandhi",
                    "Jawaharlal Nehru",
                    "Sardar Vallabhbhai Patel",
                    "Rajguru"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 5,
                "text": "What is the square root of 144?",
                "options": [
                    "10",
                    "12",
                    "14",
                    "16"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 6,
                "text": "Which planet is closest to the Sun?",
                "options": [
                    "Venus",
                    "Mercury",
                    "Earth",
                    "Mars"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 7,
                "text": "What is the currency of Japan?",
                "options": [
                    "Won",
                    "Yen",
                    "Ringgit",
                    "Baht"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 8,
                "text": "Which is the longest bone in the human body?",
                "options": [
                    "Femur",
                    "Humerus",
                    "Tibia",
                    "Fibula"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 9,
                "text": "What is 25% of 200?",
                "options": [
                    "40",
                    "50",
                    "60",
                    "70"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 10,
                "text": "Which Indian state has the largest coastline?",
                "options": [
                    "Maharashtra",
                    "Gujarat",
                    "Tamil Nadu",
                    "Kerala"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 11,
                "text": "What is the boiling point of water in Celsius?",
                "options": [
                    "90°C",
                    "100°C",
                    "110°C",
                    "120°C"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 12,
                "text": "Who wrote 'Ramayana'?",
                "options": [
                    "Vyasa",
                    "Valmiki",
                    "Tulsidas",
                    "Kalidas"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 13,
                "text": "What is the area of a square with side 5 cm?",
                "options": [
                    "20 sq cm",
                    "25 sq cm",
                    "30 sq cm",
                    "35 sq cm"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 14,
                "text": "Which gas is known as laughing gas?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Nitrous Oxide",
                    "Carbon Dioxide"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 15,
                "text": "What is the capital of France?",
                "options": [
                    "London",
                    "Berlin",
                    "Paris",
                    "Rome"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 16,
                "text": "Which is the smallest state in India by area?",
                "options": [
                    "Goa",
                    "Sikkim",
                    "Tripura",
                    "Nagaland"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 17,
                "text": "What is 15 × 12?",
                "options": [
                    "160",
                    "170",
                    "180",
                    "190"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 18,
                "text": "Which vitamin is produced in the skin when exposed to sunlight?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D"
                ],
                "correct": 3,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 19,
                "text": "Who was the first woman Prime Minister of India?",
                "options": [
                    "Indira Gandhi",
                    "Sarojini Naidu",
                    "Rajkumari Amrit Kaur",
                    "Vijaya Lakshmi Pandit"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 20,
                "text": "What is the currency of the United Kingdom?",
                "options": [
                    "Euro",
                    "Dollar",
                    "Pound",
                    "Franc"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 21,
                "text": "Which planet is known as the Red Planet?",
                "options": [
                    "Venus",
                    "Mars",
                    "Jupiter",
                    "Saturn"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 22,
                "text": "What is the largest desert in the world?",
                "options": [
                    "Sahara",
                    "Gobi",
                    "Kalahari",
                    "Thar"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 23,
                "text": "What is 144 ÷ 12?",
                "options": [
                    "10",
                    "11",
                    "12",
                    "13"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 24,
                "text": "Which gas do plants absorb during photosynthesis?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Carbon Dioxide",
                    "Hydrogen"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 25,
                "text": "Who was the first President of India?",
                "options": [
                    "Rajendra Prasad",
                    "Sardar Vallabhbhai Patel",
                    "Jawaharlal Nehru",
                    "Mahatma Gandhi"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 26,
                "text": "What is the capital of Canada?",
                "options": [
                    "Toronto",
                    "Vancouver",
                    "Ottawa",
                    "Montreal"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 27,
                "text": "Which is the longest river in India?",
                "options": [
                    "Yamuna",
                    "Godavari",
                    "Ganges",
                    "Brahmaputra"
                ],
                "correct": 2,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 28,
                "text": "What is 7 × 8?",
                "options": [
                    "54",
                    "56",
                    "58",
                    "60"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 29,
                "text": "What is the chemical symbol for gold?",
                "options": [
                    "Go",
                    "Gd",
                    "Au",
                    "Ag"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 30,
                "text": "Which battle led to the establishment of Mughal rule in India?",
                "options": [
                    "Battle of Plassey",
                    "Battle of Panipat",
                    "Battle of Haldighati",
                    "Battle of Buxar"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 31,
                "text": "What is the capital of Germany?",
                "options": [
                    "Munich",
                    "Berlin",
                    "Frankfurt",
                    "Hamburg"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 32,
                "text": "Which state is known as the 'Land of Five Rivers'?",
                "options": [
                    "Punjab",
                    "Haryana",
                    "Uttar Pradesh",
                    "Bihar"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 33,
                "text": "What is the square of 9?",
                "options": [
                    "72",
                    "81",
                    "90",
                    "99"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 34,
                "text": "Which organ purifies blood in the human body?",
                "options": [
                    "Heart",
                    "Lungs",
                    "Kidney",
                    "Liver"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 35,
                "text": "Who was the founder of the Maurya dynasty?",
                "options": [
                    "Ashoka",
                    "Chandragupta Maurya",
                    "Bindusara",
                    "Samudragupta"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 36,
                "text": "What is the capital of Italy?",
                "options": [
                    "Venice",
                    "Milan",
                    "Rome",
                    "Florence"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 37,
                "text": "Which is the highest mountain peak in India?",
                "options": [
                    "Kanchenjunga",
                    "Nanda Devi",
                    "Kamet",
                    "Trishul"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 38,
                "text": "What is 48 ÷ 6?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 39,
                "text": "What is the pH value of pure water?",
                "options": [
                    "5",
                    "6",
                    "7",
                    "8"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 40,
                "text": "Who was the first Governor General of independent India?",
                "options": [
                    "Lord Mountbatten",
                    "Rajagopalachari",
                    "Sardar Vallabhbhai Patel",
                    "Jawaharlal Nehru"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 41,
                "text": "What is the capital of Brazil?",
                "options": [
                    "Rio de Janeiro",
                    "São Paulo",
                    "Brasília",
                    "Salvador"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 42,
                "text": "Which river originates from the Himalayas?",
                "options": [
                    "Narmada",
                    "Tapti",
                    "Ganges",
                    "Cauvery"
                ],
                "correct": 2,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 43,
                "text": "What is 13 × 11?",
                "options": [
                    "133",
                    "143",
                    "153",
                    "163"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 44,
                "text": "Which gas is used in balloons to make them float?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Helium",
                    "Carbon Dioxide"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 45,
                "text": "Who was the last Mughal Emperor?",
                "options": [
                    "Akbar",
                    "Shah Jahan",
                    "Aurangzeb",
                    "Bahadur Shah Zafar"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 46,
                "text": "What is the capital of Russia?",
                "options": [
                    "St. Petersburg",
                    "Moscow",
                    "Kiev",
                    "Warsaw"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 47,
                "text": "Which is the largest state in India by area?",
                "options": [
                    "Maharashtra",
                    "Madhya Pradesh",
                    "Uttar Pradesh",
                    "Rajasthan"
                ],
                "correct": 3,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 48,
                "text": "What is 64 ÷ 8?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 49,
                "text": "What is the chemical formula for table salt?",
                "options": [
                    "NaCl",
                    "KCl",
                    "CaCl2",
                    "MgCl2"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 51,
                "text": "What is the capital of South Korea?",
                "options": [
                    "Seoul",
                    "Tokyo",
                    "Beijing",
                    "Bangkok"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 52,
                "text": "Which river is known as 'Dakshin Ganga'?",
                "options": [
                    "Krishna",
                    "Godavari",
                    "Cauvery",
                    "Tungabhadra"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 53,
                "text": "What is the atomic number of carbon?",
                "options": [
                    "4",
                    "6",
                    "8",
                    "12"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 54,
                "text": "Who was the first Indian to win a Nobel Prize?",
                "options": [
                    "Rabindranath Tagore",
                    "C.V. Raman",
                    "Mother Teresa",
                    "Amartya Sen"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 55,
                "text": "What is 17 × 6?",
                "options": [
                    "92",
                    "102",
                    "112",
                    "122"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 56,
                "text": "Which planet has the most moons?",
                "options": [
                    "Jupiter",
                    "Saturn",
                    "Uranus",
                    "Neptune"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 57,
                "text": "What is the currency of China?",
                "options": [
                    "Won",
                    "Yen",
                    "Yuan",
                    "Ringgit"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 58,
                "text": "Which blood group is known as universal donor?",
                "options": [
                    "A",
                    "B",
                    "AB",
                    "O"
                ],
                "correct": 3,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 59,
                "text": "What is 30% of 300?",
                "options": [
                    "80",
                    "90",
                    "100",
                    "110"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 60,
                "text": "Which Indian state has the most number of districts?",
                "options": [
                    "Uttar Pradesh",
                    "Maharashtra",
                    "Bihar",
                    "Madhya Pradesh"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 61,
                "text": "What is the freezing point of water in Celsius?",
                "options": [
                    "-10°C",
                    "0°C",
                    "10°C",
                    "20°C"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 62,
                "text": "Who wrote 'Mahabharata'?",
                "options": [
                    "Vyasa",
                    "Valmiki",
                    "Tulsidas",
                    "Kalidas"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 63,
                "text": "What is the perimeter of a square with side 8 cm?",
                "options": [
                    "24 cm",
                    "32 cm",
                    "40 cm",
                    "48 cm"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 64,
                "text": "Which gas is used in fire extinguishers?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Carbon Dioxide",
                    "Hydrogen"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 65,
                "text": "What is the capital of Spain?",
                "options": [
                    "Barcelona",
                    "Madrid",
                    "Seville",
                    "Valencia"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 66,
                "text": "Which is the largest union territory in India?",
                "options": [
                    "Delhi",
                    "Puducherry",
                    "Ladakh",
                    "Jammu and Kashmir"
                ],
                "correct": 3,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 67,
                "text": "What is 19 × 5?",
                "options": [
                    "85",
                    "90",
                    "95",
                    "100"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 68,
                "text": "Which vitamin helps in blood clotting?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin K"
                ],
                "correct": 3,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 69,
                "text": "Who was the first Indian woman to become a doctor?",
                "options": [
                    "Kadambini Ganguly",
                    "Sarojini Naidu",
                    "Rajkumari Amrit Kaur",
                    "Vijaya Lakshmi Pandit"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 70,
                "text": "What is the currency of Australia?",
                "options": [
                    "Dollar",
                    "Pound",
                    "Euro",
                    "Yen"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 71,
                "text": "Which planet is known as the Blue Planet?",
                "options": [
                    "Venus",
                    "Earth",
                    "Mars",
                    "Neptune"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 72,
                "text": "What is the smallest desert in the world?",
                "options": [
                    "Sahara",
                    "Gobi",
                    "Karakum",
                    "Caral"
                ],
                "correct": 3,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 73,
                "text": "What is 156 ÷ 12?",
                "options": [
                    "11",
                    "12",
                    "13",
                    "14"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 74,
                "text": "Which gas is released during photosynthesis?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Carbon Dioxide",
                    "Hydrogen"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 75,
                "text": "Who was the first Vice President of India?",
                "options": [
                    "Rajendra Prasad",
                    "Sardar Vallabhbhai Patel",
                    "Jawaharlal Nehru",
                    "Sarvepalli Radhakrishnan"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 76,
                "text": "What is the capital of Mexico?",
                "options": [
                    "Mexico City",
                    "Guadalajara",
                    "Monterrey",
                    "Puebla"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 77,
                "text": "Which is the longest river in Asia?",
                "options": [
                    "Yangtze",
                    "Ganges",
                    "Mekong",
                    "Indus"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 78,
                "text": "What is 9 × 9?",
                "options": [
                    "72",
                    "81",
                    "90",
                    "99"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 79,
                "text": "What is the chemical symbol for silver?",
                "options": [
                    "Si",
                    "Ag",
                    "Au",
                    "Fe"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 80,
                "text": "Which battle was fought between the Mauryas and the Seleucids?",
                "options": [
                    "Battle of Plassey",
                    "Battle of Panipat",
                    "Battle of the Hydaspes",
                    "Battle of Buxar"
                ],
                "correct": 2,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 81,
                "text": "What is the capital of Argentina?",
                "options": [
                    "Buenos Aires",
                    "Santiago",
                    "Lima",
                    "Bogota"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 82,
                "text": "Which state is known as the 'Spice Garden of India'?",
                "options": [
                    "Tamil Nadu",
                    "Kerala",
                    "Karnataka",
                    "Andhra Pradesh"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 83,
                "text": "What is the cube of 4?",
                "options": [
                    "32",
                    "48",
                    "64",
                    "80"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 84,
                "text": "Which organ controls the body's metabolism?",
                "options": [
                    "Heart",
                    "Brain",
                    "Thyroid",
                    "Liver"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 85,
                "text": "Who was the founder of the Gupta dynasty?",
                "options": [
                    "Samudragupta",
                    "Chandragupta I",
                    "Chandragupta II",
                    "Kumaragupta"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 86,
                "text": "What is the capital of Netherlands?",
                "options": [
                    "Amsterdam",
                    "Rotterdam",
                    "The Hague",
                    "Utrecht"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 87,
                "text": "Which is the highest waterfall in India?",
                "options": [
                    "Jog Falls",
                    "Kunchikal Falls",
                    "Dudhsagar Falls",
                    "Athirappilly Falls"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 88,
                "text": "What is 56 ÷ 7?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 89,
                "text": "What is the pH value of lemon juice?",
                "options": [
                    "2",
                    "4",
                    "6",
                    "8"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 90,
                "text": "Who was the first Chief Justice of India?",
                "options": [
                    "H.J. Kania",
                    "Patanjali Sastri",
                    "Mehr Chand Mahajan",
                    "B.V. Nagaraja"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 91,
                "text": "What is the capital of Egypt?",
                "options": [
                    "Alexandria",
                    "Cairo",
                    "Luxor",
                    "Aswan"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 92,
                "text": "Which river flows through Paris?",
                "options": [
                    "Thames",
                    "Seine",
                    "Rhine",
                    "Danube"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 93,
                "text": "What is 14 × 9?",
                "options": [
                    "116",
                    "126",
                    "136",
                    "146"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 94,
                "text": "Which gas is used in welding?",
                "options": [
                    "Oxygen",
                    "Acetylene",
                    "Nitrogen",
                    "Argon"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 95,
                "text": "Who was the first woman to win a Nobel Prize?",
                "options": [
                    "Marie Curie",
                    "Mother Teresa",
                    "Malala Yousafzai",
                    "Rosa Parks"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 96,
                "text": "What is the capital of Turkey?",
                "options": [
                    "Istanbul",
                    "Ankara",
                    "Izmir",
                    "Antalya"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 97,
                "text": "Which is the largest freshwater lake in India?",
                "options": [
                    "Chilika Lake",
                    "Wular Lake",
                    "Dal Lake",
                    "Vembanad Lake"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 98,
                "text": "What is 72 ÷ 9?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 99,
                "text": "What is the chemical formula for baking soda?",
                "options": [
                    "NaCl",
                    "NaHCO3",
                    "CaCO3",
                    "MgSO4"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 100,
                "text": "Who was the first woman to become the Prime Minister of a country?",
                "options": [
                    "Indira Gandhi",
                    "Sirimavo Bandaranaike",
                    "Golda Meir",
                    "Margaret Thatcher"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 101,
                "text": "What is the capital of Thailand?",
                "options": [
                    "Bangkok",
                    "Phuket",
                    "Chiang Mai",
                    "Pattaya"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 102,
                "text": "Which river is known as the 'Lifeline of Madhya Pradesh'?",
                "options": [
                    "Narmada",
                    "Tapti",
                    "Mahanadi",
                    "Godavari"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 103,
                "text": "What is the atomic mass of oxygen?",
                "options": [
                    "8",
                    "16",
                    "24",
                    "32"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 104,
                "text": "Who was the first Indian to go to space?",
                "options": [
                    "Rakesh Sharma",
                    "Kalpana Chawla",
                    "Sunita Williams",
                    "Satyendra Nath Bose"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 105,
                "text": "What is 21 × 4?",
                "options": [
                    "74",
                    "84",
                    "94",
                    "104"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 106,
                "text": "Which planet is known as the 'Morning Star'?",
                "options": [
                    "Venus",
                    "Mercury",
                    "Mars",
                    "Jupiter"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 107,
                "text": "What is the currency of Singapore?",
                "options": [
                    "Ringgit",
                    "Baht",
                    "Dollar",
                    "Rupee"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 108,
                "text": "Which vitamin is also known as ascorbic acid?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 109,
                "text": "What is 45% of 200?",
                "options": [
                    "80",
                    "85",
                    "90",
                    "95"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 110,
                "text": "Which Indian state has the highest literacy rate?",
                "options": [
                    "Kerala",
                    "Goa",
                    "Mizoram",
                    "Tripura"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 111,
                "text": "What is the speed of light in vacuum?",
                "options": [
                    "3 × 10^6 m/s",
                    "3 × 10^7 m/s",
                    "3 × 10^8 m/s",
                    "3 × 10^9 m/s"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 112,
                "text": "Who wrote 'Geetanjali'?",
                "options": [
                    "Bankim Chandra Chatterjee",
                    "Rabindranath Tagore",
                    "Sarojini Naidu",
                    "Premchand"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 113,
                "text": "What is the area of a rectangle with length 12 cm and breadth 8 cm?",
                "options": [
                    "80 sq cm",
                    "90 sq cm",
                    "96 sq cm",
                    "100 sq cm"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 114,
                "text": "Which gas is used in refrigerators?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Ammonia",
                    "Carbon Dioxide"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 115,
                "text": "What is the capital of Portugal?",
                "options": [
                    "Lisbon",
                    "Porto",
                    "Coimbra",
                    "Faro"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 116,
                "text": "Which is the smallest union territory in India?",
                "options": [
                    "Lakshadweep",
                    "Daman and Diu",
                    "Dadra and Nagar Haveli",
                    "Puducherry"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 117,
                "text": "What is 23 × 3?",
                "options": [
                    "59",
                    "69",
                    "79",
                    "89"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 118,
                "text": "Which vitamin is essential for vision?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 119,
                "text": "Who was the first Indian woman to win an Olympic medal?",
                "options": [
                    "P.T. Usha",
                    "Karnam Malleswari",
                    "Mary Kom",
                    "Saina Nehwal"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 120,
                "text": "What is the currency of Switzerland?",
                "options": [
                    "Euro",
                    "Franc",
                    "Mark",
                    "Krone"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 121,
                "text": "Which planet is known as the 'Giant Planet'?",
                "options": [
                    "Mars",
                    "Jupiter",
                    "Saturn",
                    "Uranus"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 122,
                "text": "What is the largest island in the world?",
                "options": [
                    "Australia",
                    "Greenland",
                    "New Guinea",
                    "Borneo"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 123,
                "text": "What is 168 ÷ 14?",
                "options": [
                    "10",
                    "11",
                    "12",
                    "13"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 124,
                "text": "Which gas is produced during respiration?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Carbon Dioxide",
                    "Hydrogen"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 125,
                "text": "Who was the first Education Minister of India?",
                "options": [
                    "Rajendra Prasad",
                    "Sardar Vallabhbhai Patel",
                    "Jawaharlal Nehru",
                    "Maulana Abul Kalam Azad"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 126,
                "text": "What is the capital of Chile?",
                "options": [
                    "Santiago",
                    "Buenos Aires",
                    "Lima",
                    "Bogota"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 127,
                "text": "Which is the longest river in Africa?",
                "options": [
                    "Congo",
                    "Zambezi",
                    "Nile",
                    "Niger"
                ],
                "correct": 2,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 128,
                "text": "What is 11 × 11?",
                "options": [
                    "111",
                    "121",
                    "131",
                    "141"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 129,
                "text": "What is the chemical symbol for iron?",
                "options": [
                    "Ir",
                    "Fe",
                    "In",
                    "Io"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 130,
                "text": "Which battle marked the end of Mughal rule in India?",
                "options": [
                    "Battle of Plassey",
                    "Battle of Buxar",
                    "Third Battle of Panipat",
                    "Battle of Haldighati"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 131,
                "text": "What is the capital of Indonesia?",
                "options": [
                    "Jakarta",
                    "Bali",
                    "Surabaya",
                    "Bandung"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 132,
                "text": "Which state is known as the 'Land of Rising Sun'?",
                "options": [
                    "Arunachal Pradesh",
                    "Assam",
                    "Meghalaya",
                    "Nagaland"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 133,
                "text": "What is the square root of 121?",
                "options": [
                    "9",
                    "10",
                    "11",
                    "12"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 134,
                "text": "Which organ produces insulin?",
                "options": [
                    "Liver",
                    "Pancreas",
                    "Kidney",
                    "Stomach"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 135,
                "text": "Who was the founder of the Chola dynasty?",
                "options": [
                    "Rajaraja I",
                    "Rajendra I",
                    "Karikala",
                    "Vijayalaya"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 136,
                "text": "What is the capital of Sweden?",
                "options": [
                    "Stockholm",
                    "Oslo",
                    "Copenhagen",
                    "Helsinki"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 137,
                "text": "Which is the highest dam in India?",
                "options": [
                    "Bhakra Dam",
                    "Nagarjuna Sagar Dam",
                    "Sardar Sarovar Dam",
                    "Tehri Dam"
                ],
                "correct": 3,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 138,
                "text": "What is 63 ÷ 9?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 139,
                "text": "What is the pH value of blood?",
                "options": [
                    "6.5",
                    "7.0",
                    "7.4",
                    "8.0"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 140,
                "text": "Who was the first Indian to become the President of the United Nations General Assembly?",
                "options": [
                    "Vijaya Lakshmi Pandit",
                    "Rajkumari Amrit Kaur",
                    "Sarojini Naidu",
                    "Indira Gandhi"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 141,
                "text": "What is the capital of New Zealand?",
                "options": [
                    "Auckland",
                    "Wellington",
                    "Christchurch",
                    "Dunedin"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 142,
                "text": "Which river is known as the 'Holy River'?",
                "options": [
                    "Yamuna",
                    "Ganges",
                    "Saraswati",
                    "Sindhu"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 143,
                "text": "What is 16 × 7?",
                "options": [
                    "102",
                    "112",
                    "122",
                    "132"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 144,
                "text": "Which gas is used in scuba diving cylinders?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Compressed Air",
                    "Helium"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 145,
                "text": "Who was the first woman to climb Mount Everest?",
                "options": [
                    "Junko Tabei",
                    "Bachendri Pal",
                    "Santosh Yadav",
                    "Arunima Sinha"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 146,
                "text": "What is the capital of Norway?",
                "options": [
                    "Stockholm",
                    "Oslo",
                    "Copenhagen",
                    "Helsinki"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 147,
                "text": "Which is the largest saltwater lake in India?",
                "options": [
                    "Chilika Lake",
                    "Pulicat Lake",
                    "Vembanad Lake",
                    "Sambhar Lake"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 148,
                "text": "What is 81 ÷ 9?",
                "options": [
                    "7",
                    "8",
                    "9",
                    "10"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 149,
                "text": "What is the chemical formula for washing soda?",
                "options": [
                    "Na2CO3",
                    "NaHCO3",
                    "CaCO3",
                    "MgSO4"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 150,
                "text": "Who was the first woman to become the Chief Minister of a state in India?",
                "options": [
                    "Sucheta Kripalani",
                    "Rajkumari Amrit Kaur",
                    "Vijaya Lakshmi Pandit",
                    "Sarojini Naidu"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 151,
                "text": "What is the capital of Vietnam?",
                "options": [
                    "Hanoi",
                    "Ho Chi Minh City",
                    "Da Nang",
                    "Hai Phong"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 152,
                "text": "Which river is known as the 'River of Sorrow'?",
                "options": [
                    "Kosi",
                    "Damodar",
                    "Subarnarekha",
                    "Brahmani"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 153,
                "text": "What is the atomic number of hydrogen?",
                "options": [
                    "1",
                    "2",
                    "3",
                    "4"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 154,
                "text": "Who was the first Indian to win the Booker Prize?",
                "options": [
                    "R.K. Narayan",
                    "V.S. Naipaul",
                    "Salman Rushdie",
                    "Arundhati Roy"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 155,
                "text": "What is 25 × 3?",
                "options": [
                    "65",
                    "75",
                    "85",
                    "95"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 156,
                "text": "Which planet has a day longer than its year?",
                "options": [
                    "Venus",
                    "Mercury",
                    "Mars",
                    "Earth"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 157,
                "text": "What is the currency of South Africa?",
                "options": [
                    "Rand",
                    "Pound",
                    "Dollar",
                    "Euro"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 158,
                "text": "Which vitamin is produced in the human body with the help of sunlight?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D"
                ],
                "correct": 3,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 159,
                "text": "What is 60% of 150?",
                "options": [
                    "80",
                    "85",
                    "90",
                    "95"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 160,
                "text": "Which Indian state has the longest coastline?",
                "options": [
                    "Maharashtra",
                    "Gujarat",
                    "Tamil Nadu",
                    "Kerala"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 161,
                "text": "What is the melting point of ice in Celsius?",
                "options": [
                    "-10°C",
                    "0°C",
                    "10°C",
                    "20°C"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 162,
                "text": "Who wrote 'The Discovery of India'?",
                "options": [
                    "Mahatma Gandhi",
                    "Jawaharlal Nehru",
                    "Sardar Vallabhbhai Patel",
                    "Rajguru"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 163,
                "text": "What is the volume of a cube with side 6 cm?",
                "options": [
                    "144 cubic cm",
                    "180 cubic cm",
                    "216 cubic cm",
                    "240 cubic cm"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 164,
                "text": "Which gas is used in electric bulbs?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Argon",
                    "Helium"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 165,
                "text": "What is the capital of Greece?",
                "options": [
                    "Athens",
                    "Rome",
                    "Berlin",
                    "Paris"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 166,
                "text": "Which is the largest district in India by area?",
                "options": [
                    "Kutch",
                    "Leh",
                    "Barmer",
                    "Jaisalmer"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 167,
                "text": "What is 27 × 2?",
                "options": [
                    "44",
                    "48",
                    "52",
                    "54"
                ],
                "correct": 3,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 168,
                "text": "Which vitamin helps in the formation of collagen?",
                "options": [
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 169,
                "text": "Who was the first Indian woman to become a judge of the Supreme Court?",
                "options": [
                    "Justice Fathima Beevi",
                    "Justice B.V. Nagarathna",
                    "Justice Indu Malhotra",
                    "Justice Indira Banerjee"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 170,
                "text": "What is the currency of Brazil?",
                "options": [
                    "Peso",
                    "Real",
                    "Dollar",
                    "Euro"
                ],
                "correct": 1,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 171,
                "text": "Which planet is known as the 'Evening Star'?",
                "options": [
                    "Venus",
                    "Mercury",
                    "Mars",
                    "Jupiter"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 172,
                "text": "What is the smallest continent in the world?",
                "options": [
                    "Australia",
                    "Europe",
                    "Antarctica",
                    "South America"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 173,
                "text": "What is 180 ÷ 15?",
                "options": [
                    "10",
                    "11",
                    "12",
                    "13"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 174,
                "text": "Which gas is used in the preparation of ammonia?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Hydrogen",
                    "Carbon Dioxide"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 175,
                "text": "Who was the first Indian to be awarded the Bharat Ratna posthumously?",
                "options": [
                    "Mahatma Gandhi",
                    "Sardar Vallabhbhai Patel",
                    "Jawaharlal Nehru",
                    "Rajguru"
                ],
                "correct": 1,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 176,
                "text": "What is the capital of Kenya?",
                "options": [
                    "Nairobi",
                    "Addis Ababa",
                    "Kampala",
                    "Dar es Salaam"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 177,
                "text": "Which is the longest river in South America?",
                "options": [
                    "Amazon",
                    "Parana",
                    "Orinoco",
                    "Magdalena"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 178,
                "text": "What is 12 × 12?",
                "options": [
                    "124",
                    "134",
                    "144",
                    "154"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 179,
                "text": "What is the chemical symbol for copper?",
                "options": [
                    "Co",
                    "Cu",
                    "Ca",
                    "Cr"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 180,
                "text": "Which battle led to the establishment of British rule in India?",
                "options": [
                    "Battle of Plassey",
                    "Battle of Panipat",
                    "Battle of Buxar",
                    "Battle of Haldighati"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 181,
                "text": "What is the capital of Malaysia?",
                "options": [
                    "Kuala Lumpur",
                    "Singapore",
                    "Bangkok",
                    "Jakarta"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 182,
                "text": "Which state is known as the 'Fruit Bowl of India'?",
                "options": [
                    "Himachal Pradesh",
                    "Jammu and Kashmir",
                    "Uttarakhand",
                    "Sikkim"
                ],
                "correct": 1,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 183,
                "text": "What is the cube root of 27?",
                "options": [
                    "2",
                    "3",
                    "4",
                    "5"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 184,
                "text": "Which organ is responsible for detoxification of blood?",
                "options": [
                    "Heart",
                    "Kidney",
                    "Liver",
                    "Lungs"
                ],
                "correct": 2,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 185,
                "text": "Who was the founder of the Pallava dynasty?",
                "options": [
                    "Mahendravarman I",
                    "Narasimhavarman I",
                    "Simhavishnu",
                    "Paramesvaravarman I"
                ],
                "correct": 2,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 186,
                "text": "What is the capital of Denmark?",
                "options": [
                    "Stockholm",
                    "Oslo",
                    "Copenhagen",
                    "Helsinki"
                ],
                "correct": 2,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 187,
                "text": "Which is the highest peak in South India?",
                "options": [
                    "Anamudi",
                    "Doddabetta",
                    "Mukurthi",
                    "Kodaikanal"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 188,
                "text": "What is 70 ÷ 10?",
                "options": [
                    "6",
                    "7",
                    "8",
                    "9"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 189,
                "text": "What is the pH value of milk?",
                "options": [
                    "4.5",
                    "6.5",
                    "7.0",
                    "8.5"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 190,
                "text": "Who was the first Indian to become the Chairman of the International Court of Justice?",
                "options": [
                    "B.V. Nagaraja",
                    "R.S. Pathak",
                    "Dalveer Bhandari",
                    "Nagendra Singh"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 191,
                "text": "What is the capital of Peru?",
                "options": [
                    "Lima",
                    "Bogota",
                    "Santiago",
                    "Buenos Aires"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 192,
                "text": "Which river is known as the 'Mighty Brahmaputra'?",
                "options": [
                    "Ganges",
                    "Yamuna",
                    "Brahmaputra",
                    "Indus"
                ],
                "correct": 2,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 193,
                "text": "What is 18 × 8?",
                "options": [
                    "134",
                    "144",
                    "154",
                    "164"
                ],
                "correct": 1,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 194,
                "text": "Which gas is used in the manufacture of fertilizers?",
                "options": [
                    "Oxygen",
                    "Nitrogen",
                    "Hydrogen",
                    "Carbon Dioxide"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 195,
                "text": "Who was the first woman to win the Nobel Peace Prize?",
                "options": [
                    "Marie Curie",
                    "Mother Teresa",
                    "Malala Yousafzai",
                    "Jane Addams"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 196,
                "text": "What is the capital of Finland?",
                "options": [
                    "Stockholm",
                    "Oslo",
                    "Copenhagen",
                    "Helsinki"
                ],
                "correct": 3,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 197,
                "text": "Which is the largest peninsula in the world?",
                "options": [
                    "Arabian Peninsula",
                    "Indian Peninsula",
                    "Scandinavian Peninsula",
                    "Iberian Peninsula"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 198,
                "text": "What is 90 ÷ 10?",
                "options": [
                    "7",
                    "8",
                    "9",
                    "10"
                ],
                "correct": 2,
                "subject": "Mathematics",
                "marks": 1
            },
            {
                "id": 199,
                "text": "What is the chemical formula for lime?",
                "options": [
                    "CaO",
                    "CaCO3",
                    "Ca(OH)2",
                    "CaCl2"
                ],
                "correct": 0,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 200,
                "text": "Who was the first woman to become the Governor of a state in India?",
                "options": [
                    "Sarojini Naidu",
                    "Rajkumari Amrit Kaur",
                    "Vijaya Lakshmi Pandit",
                    "Sucheta Kripalani"
                ],
                "correct": 0,
                "subject": "History",
                "marks": 1
            },
            {
                "id": 201,
                "text": "What is the capital of Philippines?",
                "options": [
                    "Manila",
                    "Jakarta",
                    "Bangkok",
                    "Singapore"
                ],
                "correct": 0,
                "subject": "General Awareness",
                "marks": 1
            },
            {
                "id": 202,
                "text": "Which river is known as the 'River of Gold'?",
                "options": [
                    "Subarnarekha",
                    "Sone",
                    "Koel",
                    "South Koel"
                ],
                "correct": 0,
                "subject": "Geography",
                "marks": 1
            },
            {
                "id": 203,
                "text": "What is the atomic number of helium?",
                "options": [
                    "1",
                    "2",
                    "3",
                    "4"
                ],
                "correct": 1,
                "subject": "General Science",
                "marks": 1
            },
            {
                "id": 204,
                "text": "Who was the first Indian to win the Magsaysay Award?",
                "options": [
                    "Vinayak Krishna Gokhale",
                    "Jayaprakash Narayan",
                    "Mother Teresa",
                    "Acharya Kripalani"
                ],
                "correct": 3,
                "subject": "History",
                "marks": 1
            }
        ],
        "createdBy": "507f1f77bcf86cd799439012",
        "createdAt": "2026-02-20T10:00:00.000Z"
    };

    // Add the new test to the mocktests array
    mocktests.push(ntpcTest2);

    // Write back to file
    fs.writeFileSync('mocktests.json', JSON.stringify(mocktests, null, 2));

    console.log('Successfully created NTPC Mock Test 2 with 50 questions');

} catch (error) {
    console.error('Error:', error);
}
import fs from 'fs';

// NTPC questions to add - replace these with your actual questions
const newNtpcQuestions = [
  {
    text: "Which country will host the 2034 FIFA World Cup?",
    options: ["Saudi Arabia", "Brazil", "Russia", "Qatar"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The marked price of a shirt is ₹1,200. A shopkeeper offers two successive discounts of 5% and 15% on the marked price. By how many rupees is the selling price less than the marked price?",
    options: ["₹231", "₹141", "₹131", "₹241"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "A question is followed by two statements numbered (I) and (II). You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and decide the appropriate answer. What is Rahul's age(in years)? Statements: I. Rahul was born when his father was 33 years old. II. Rahul is 29 years younger than his mother.",
    options: ["Data in Statement II alone is sufficient to answer the question while data in statement I is not", "Both statements I and II together are NOT sufficient to answer the question", "Both statements I and II together (and not statement I alone or statement II alone) are sufficient to answer the question.", "Data in statement I alone is sufficient to answer the question while data in statement II is not"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Infant mortality rate is the number of infants per thousand who die before reaching year(s) of age.",
    options: ["three", "one", "two", "six"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["RX – MS", "NR – GL", "MF – HA", "IO – DJ"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, India launched its first Artificial Intelligence (AI)-powered Anganwadi at which location, marking a major advancement in early childhood education?",
    options: ["Pipariya village, Madhya Pradesh", "Khargone village, Maharashtra", "Waddhamna village, Nagpur district, Maharashtra", "Dharampur village, Gujarat"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In a certain code, 'food is tasty' is coded as 'gm rt pj', 'snack is good' is coded as 'xl rt bn', and 'tasty good meal' is coded as 'pj bn dv'. What is the code for 'meal' in that code? (All codes are two-letter codes.)",
    options: ["bn", "dv", "rt", "pj"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "A trader gives 10% discount on the marked price of an article and gives 4 articles free for buying 15 articles and gains 35% in the entire transaction. Assuming a customer pays for 15 articles, the marked price of an article is what percentage more than its cost price?",
    options: ["90%", "89%", "95%", "94%"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["NSS", "LPQ", "XBC", "SWX"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which of the following Articles of the Indian Constitution automatically suspends the Fundamental Rights during emergencies?",
    options: ["359", "356", "352", "358"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The number 977340 is divisible by:",
    options: ["35", "24", "37", "34"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. Statements: Some calculators are stones. All calculators are pens. No calculator is an octopus. Conclusions: (I): No octopus is a stone. (II): Some pens are octopuses.",
    options: ["Neither conclusion (I) nor (II) follows", "Only conclusion (I) follows", "Only conclusion (II) follows", "Both conclusions (I) and (II) follow"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The 'Chennai Port' is located along which of the following water bodies?",
    options: ["Andaman Sea", "Arabian Sea", "Bay of Bengal", "Gulf of Mannar"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What will come in the place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 26 + 8 × 4 − 10 ÷ 5 = ?",
    options: ["75", "73", "77", "74"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Who among the following is credited with the composition of a text called 'Gatha Saptasati' or 'Saptasati'?",
    options: ["Srimukha", "Hala", "Gautamiputra", "Satakarni I"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The ratio of the cost prices of articles X and Y is 3 : 7. A man earns a profit of 14% by selling X and loses 11% by selling Y. What is his gain/loss percentage in the entire transaction?",
    options: ["Gain, 3.5%", "Loss, 3%", "Loss, 3.5%", "Gain, 5%"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "On 3 June 2025, India secured the presidency of which international organisation, defeating Austria with 87 out of 141 votes?",
    options: ["United Nations Public Administration Network (UNPAN)", "Global Institute of Governance and Public Administration (GIGPA)", "Commonwealth Association for Public Administration (CAPA)", "International Institute of Administrative Sciences (IIAS)"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "On 3 March 2025, the world observed World Wildlife Day with which theme?",
    options: ["Recovering Key Species for Ecosystem Restoration", "Forests and Livelihoods: Sustaining People and Planet", "Wildlife Conservation Finance: Investing in People and Planet", "Partnerships for Wildlife Conservation"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A, B, C, D, E, F, G and H are sitting around a square table facing the centre of the table. Some of them are sitting at the corners while some are sitting at the exact centre of the sides. F sits second to the right of G. F sits at one of the corners. Only three people sit between G and E when counted from the left of G. H sits third to the left of E. Only three people sit between H and B when counted from the left of H. C sits second to the right of B. D is not an immediate neighbour of E. How many people sit between E and D, when counted from the left of D?",
    options: ["None", "One", "Two", "More than two"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In the following series, only one letter-cluster is incorrect. Select the INCORRECT letter-cluster. HQK KNN NKQ QHS TEW WBZ",
    options: ["NKQ", "TEW", "QHS", "WBZ"],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which of the following is NOT a component of essential maternal care?",
    options: ["Supplementation of iron and folic acid", "Tetanus immunisation", "Education on breastfeeding practices", "Intrauterine insemination (IUI)"],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 7, 25, 61, 115, 187, ?",
    options: ["278", "277", "276", "275"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "What was the ranking of India in the Sustainable Development Goals (SDG) Index according to the 2025 edition of the Sustainable Development Report released in June 2025?",
    options: ["121", "106", "99", "114"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "MOST is related to EFKK in a certain way based on the English alphabetical order. In the same way, GEMJ is related to YVEA. To which of the given options is IDOI related, following the same logic?",
    options: ["AUZG", "AGUZ", "AUGZ", "AGZU"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, which facility was inaugurated by the Chief of the Army Staff (COAS), General Upendra Dwivedi, at IIT Madras to bridge academic research and military needs?",
    options: ["Project SAMBHAV Secure Army Mobile Lab", "Bharat Military Technology Incubation Hub", "Agnishodh, the Indian Army Research Cell (IARC)", "Defence Innovation and Technology Research Centre"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The sides of a triangle are 70 cm, 56 cm and 42 cm. What is its area? (in cm²)",
    options: ["1176", "1171", "1186", "1211"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "During a sale 50% of the goods are sold at 45% profit, 30% of the remaining goods are sold at 27% profit and the still remaining goods are sold at a loss of 43%. If there is an overall profit of x%, then what is the value of x?",
    options: ["11.5", "10", "12", "13"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Find the weighted average of the numbers 17, 12, 23, 45, and 301, using the respective weights 29, 87, 15, 26, and 18.",
    options: ["58.4", "42.42", "42.5", "48.4"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following is NOT a direct tax?",
    options: ["Income tax", "Tax on capital gains", "Corporate tax", "Value Added Tax (VAT)"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Gharana Parampara is found in which of the following?",
    options: ["Karnataka Classical Music", "Hindustani Classical Music", "Hindustani Lok Music", "Karnataka Folk Music"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which climate classification system is most widely used in the world?",
    options: ["Trewartha Classification", "Thornthwaite Classification", "Strahler Classification", "Koppen Classification"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which of the following zones lies between low and high tide in sea margins?",
    options: ["Foreshore", "Shoreline", "Near-shore", "Tidal zone"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Who among the following was the Prime Minister of India when India launched its Chandrayaan-2 mission?",
    options: ["Dr Manmohan Singh", "PV Narasimha Rao", "Atal Bihari Vajpayee", "Narendra Modi"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In MS Excel 2019, what is the maximum column width that can be set, and what does it represent?",
    options: ["409 – Represents the number of visible characters possible in a zoomed-out view", "255 – Represents the number of characters in the default font that fit in a cell", "255 – Represents pixels based on the monitor resolution", "32767 – Represents the maximum number of characters storable in a cell"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In a terrestrial ecosystem, green plants capture approximately what percentage of solar energy falling on their leaves?",
    options: ["10%", "1%", "5%", "0.01%"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "What does the number of population living in cities referred to as?",
    options: ["Growth Rate", "Population Density", "Urbanisation", "Crude Birth Rate"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In the context of operating systems, what does PCB stand for?",
    options: ["Process Control Block", "Printed Circuit Board", "Program Control Board", "Permanent Code Buffer"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In August 2025, Spanish tennis star Carlos Alcaraz won his first-ever Cincinnati Open title after which player retired in the final?",
    options: ["Alexander Zverev", "Novak Djokovic", "Jannik Sinner", "Daniil Medvedev"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 2 12 60 240 ? 1440",
    options: ["760", "720", "660", "780"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Samar starts from point A and drives 7 km towards east. He then takes a right turn and drives 9 km. He takes a final right turn and drives 13 km and stops at point B. Wahid starts from point P, which is 14 km east of Point A, and drives 3 km towards west. He then takes a left turn and drives 9 km. He takes a final right turn and drives 8 km and stops at Point Q. What is the shortest distance between Point Q and Point B? (All turns are 90 degree turns only.)",
    options: ["11 km", "10 km", "9 km", "8 km"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "If 'A' stands for '+', 'B' stands for '−', 'C' stands for '×' and 'D' stands for '÷', what will come in place of the question mark (?) in the following equation? 25 C 3 B 12 D 4 A 10 = ?",
    options: ["83", "81", "82", "80"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "As part of an initiative of the Union government, the NCCF started selling onions through mobile vans in Mumbai during September 2025 at subsidized rates. What does NCCF stand for?",
    options: ["National Consumer Confederation for Food", "National Cooperative Consumers' Federation of India", "National Cooperative Confederation for Food supplies", "National Consumer Cooperative for Food distribution"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In July 2025, the Indian Army began restructuring single-arm brigades into integrated combat units combining infantry, tanks, artillery, engineers, UAVs and Special Forces. What are these units called?",
    options: ["Agni Multi-Domain Combat Units", "Rudra All-Arms Brigades", "Vajra Integrated Battle Groups", "Sena Combined Operations Brigades"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In the following series, only one letter-cluster is incorrect. Select the INCORRECT letter-cluster. FHK IKN LNQ OQT RSW",
    options: ["OQT", "FHK", "LNQ", "RSW"],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which meristematic tissue is found at nodes and helps in regrowth of grasses?",
    options: ["Lateral", "Intercalary", "Permanent", "Apical"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Which keyboard shortcut allows you to quickly delete the word to the left of the cursor in MS Word 2019?",
    options: ["Ctrl + Backspace", "Shift + Backspace", "Alt + Backspace", "Ctrl + Delete"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In the substitution of methane with chlorine, sunlight is required to:",
    options: ["initiate free radical formation", "absorb chlorine", "provide heat", "prevent oxidation"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "What will come in place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 32 − 15 ÷ 5 + 10 × 2 = ?",
    options: ["101", "100", "103", "102"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which keyboard shortcut allows you to open the Open dialog box in MS PowerPoint 2019 for selecting a file to open?",
    options: ["Ctrl + O", "Shift + O", "Alt + O", "Ctrl + Shift + O"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "A group of 30 students has secured the average marks of 70 and another group of 20 students has secured the average marks of 80. What is the average marks secured by students of both the groups taken together?",
    options: ["72", "74", "76", "78"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "India's North Central Railway Zone's Headquarter is located in",
    options: ["Jabalpur", "Prayagraj", "Jaipur", "Bilaspur"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Refer to the following letter, number, symbol series and answer the question (Left) $ T 1 and 9 Z 7 * A M S 1 * D % 7 * (Right) If all the symbols are dropped from the series, which of the following will be seventh from the right?",
    options: ["T", "7", "9", "1"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Find the number of bricks, each measuring 72 cm × 50 cm × 25 cm, required to construct a wall 81 m long, 29 m high and 0.8 m thick, while the sand and cement mixture occupies 40% of the total volume of wall.",
    options: ["12496", "12687", "12528", "12727"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "A, B, C, D, E and F have different heights. Only two people have scored more than A. Only B has scored less than D. X has scored more than Y but less than C. How many people have scored more than X?",
    options: ["Four", "One", "Two", "Three"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Who among the following was the Chola conqueror of Ganga?",
    options: ["Rajaraja I", "Rajendra I", "Aditya", "Vijayalaya"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Mahatma Gandhi labelled which repressive British legislation as the 'Black Act' and called for an All-India mass protest against it in 1919?",
    options: ["Indian Councils Act", "Rowlatt Act", "Vernacular Press Act", "Arms Act"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which of the following ratios is the greatest? 436",
    options: ["13 : 40", "23 : 45", "19 : 43", "20 : 38"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "MPQO is related to UXYW in a certain way based on the English alphabetical order. In the same way, DGHF is related to LOPN. To which of the given options is KNOM related, following the same logic?",
    options: ["SWUV", "SVWU", "SUWV", "SWVU"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The primary force responsible for pulling water upward in tall plants is",
    options: ["transpiration", "root pressure", "guttation", "osmosis"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Each of P, Q, R, S, T, U and V has an exam on a different day of a week starting from Monday and ending on Sunday of the same week. Q has an exam on Thursday. Exactly four people have an exam between U and P, neither of whom has an exam on Sunday. R has an exam immediately before S. V does not have an exam on Friday. U does not have an exam after S. How many people have exams after P?",
    options: ["4", "3", "1", "2"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Study the given Venn diagram carefully and answer the question that follows. The numbers in different sections indicate the number of persons. How many Ministers are there who are Managers but NOT Engineers?",
    options: ["10", "8", "9", "18"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 12, 25, 51, 90, 142, ?",
    options: ["207", "206", "208", "209"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following is the characteristic of Montane Forest?",
    options: ["Some of the important trees of this forest are ebony, mahogany etc.", "Royal Bengal Tiger is the famous animal in these forests.", "Evergreen broad-leaf trees, such as oaks and chestnuts predominate here.", "Teak is the most dominant species of this forest."],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In a certain code language, A + B means 'A is the mother of B', A – B means 'A is the brother of B', A x B means 'A is the wife of B', and A ÷ B means 'A is the father of B'. Which of the following means that R is the mother's brother of T?",
    options: ["P x Q ÷ R – S x T", "P ÷ Q x R ÷ S + T", "P ÷ Q x R – S + T", "P ÷ Q – R x S – T"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In the following series, only one letter-cluster is incorrect. Select the INCORRECT letter-cluster. JFB RNJ ZVR HDZ PLK XTP",
    options: ["HDZ", "ZVR", "PLK", "RNJ"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The name given by Wegener to a huge water body that surrounded Pangaea is:",
    options: ["Laurasia", "Water hemisphere", "Tethys", "Panthalassa"],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "The price of a product is increased by 15% and then a discount of 8% is applied. Find the net percentage increase in the price.",
    options: ["5%", "6.2%", "7%", "5.8%"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which is the letter-cluster pair that DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["KO−NR", "MQ−PT", "AE−DH", "GK−IP"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "From a taxi stand, two cabs start at a speed of 57 km/hr at an interval of 12 minutes, both cabs travelling in the same direction. A man coming in the opposite direction towards the taxi stand meets the cabs at an interval of 10 minutes. Find the speed (in km/hr) of the man.",
    options: ["7.9", "12.7", "9.5", "11.4"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The ratio of the salaries of two employees is 3 : 4. If the first employee's salary is increased by 10% and the second employee's salary is increased by 20%, what will be the new ratio of their salaries?",
    options: ["33:56", "33:47", "3:4", "11:16"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Ramesh invested ₹25,000 each in two different schemes for 2 years. The rate of interest in the first scheme is 8% per annum, compounded annually, and in the second scheme it is 6% per annum, compounded annually. What is the difference in the compound interest earned from both the schemes?",
    options: ["₹1,070", "₹1,050", "₹1,060", "₹1,040"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The average of five consecutive integers is 12. What is the largest of these integers?",
    options: ["13", "16", "11", "14"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which country is known for its unique 'Dragon King' monarchy?",
    options: ["Bhutan", "Sri Lanka", "China", "Bangladesh"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What does the number of compressions or rarefactions passing a point per unit time represent in a sound wave?",
    options: ["Wavelength", "Frequency", "Amplitude", "Loudness"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In the following triads, each group of letters is related to the subsequent one following a certain logic. Select from the given options, the one which follows the same logic. WASH - HSWA - WSAH NEST - TSNE - NSET",
    options: ["FOGS - SGFO - OGFS", "PACE - PCAE - ECAP", "TRAY - RAYT - RAYT", "OILS - SLOI - OLIS"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The average of three numbers is 49. The first number is twice the second, and the second is twice the third. What is the largest number?",
    options: ["21", "42", "84", "63"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following are aspects of the Centre-State legislative relation?",
    options: ["Territorial extent of Central and state legislation", "Distribution of legislative subjects", "Parliamentary legislation in the state field", "Centre's control over state legislation"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In the following number-pairs, the second number is obtained by applying certain mathematical operation(s) to the first number. Select the number-pair in which the numbers are related in the same way as are the numbers of the following pairs. (NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) 11, 68 14, 86",
    options: ["17, 103", "17, 104", "18, 103", "18, 104"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Namesh starts from point A and drives 4 km towards west. He then takes a left turn and drives 5 km. He takes a final left turn and drives 6 km and stops at point B. Rimit starts from point P, which is 16 km east of Point A, and drives 3 km towards east. He then takes a right turn and drives 5 km. He takes a final left turn and drives 3 km and stops at Point Q. What is the shortest distance between Point Q and Point B? (All turns are 90 degree turns only.)",
    options: ["19 km", "21 km", "20 km", "22 km"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In this question, a statement is given followed by two courses of action, numbered I and II. You must assume everything in the statement to be true, and on the basis of the information given in the statement, decide which of the given courses of action logically follow(s) for pursuing. Statement: Reports indicate that fish populations in River Y have declined sharply due to excessive fishing and industrial pollution. Courses of Action: I. Fishing in River Y should be regulated for at least six months. II. Industries should be ordered to treat waste before discharging into River Y.",
    options: ["Only II follows", "Neither I nor II follows", "Only I follows", "Both I and II follow"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which of the following Articles deals with the composition of the panchayats?",
    options: ["Article 243D", "Article 243C", "Article 243B", "Article 243A"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Eight people are sitting in two parallel rows containing 4 people each in such a way that there is equal distance between adjacent persons. In row 1 – A, D, O and P are seated and all of them are facing south. In row 2 – U,W, Y and F are seated and all of them are facing north. Thus each person faces another person from the other row. U sits third to the left of Y. The one facing P is an immediate neighbour of Y. A sits at some place to the right of P and is not facing W. D sits third to the right of O. Who amongst the following faces F?",
    options: ["U", "D", "A", "W"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 9, 25, 57, 105, 169, ?",
    options: ["248", "247", "249", "250"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In the context of the Revolt of 1857, what did the General Service Enlistment Act of 1856 require of sepoys?",
    options: ["Restriction on marrying without the permission of British officers", "Mandatory conversion of sepoys to Christianity before joining service", "Prohibition on wearing religious symbols such as caste marks or beards", "Compulsory overseas service, violating the religious beliefs of some sepoys"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In this question, a statement is given followed by two courses of action, numbered I and II. You must assume everything in the statement to be true, and on the basis of the information given in the statement, decide which of the given courses of action logically follow(s) for pursuing. Statement: Many students in rural schools fail to clear the basic reading and writing tests due to lack of trained teachers and poor infrastructure. Courses of Action: I. Immediate recruitment and training of teachers should be carried out in rural areas. II. All students failing the tests should be expelled from schools to maintain quality.",
    options: ["Neither I nor II follows", "Only II follows", "Both I and II follow", "Only I follows"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which letter-cluster should replace # and % so that the pattern and relationship followed between the letter-cluster pair on the left side of :: is the same as that on the right side of ::? # : NVS :: JRO : %",
    options: ["# = MUR, % = KSP", "# = MUS, % = KSP", "# = MUR, % = KSO", "# = MUR, % = KRP"],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, researchers demonstrated that genetically engineered Escherichia coli (E. coli) bacteria can function as which of the following, directly interfacing with electronics?",
    options: ["Self-powered chemical sensors", "Wireless energy storage units", "Microbial fuel cells for electricity generation", "Bio-fueled medical implants"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "A shop offers three successive discounts of 10%, 15% and 20% on a product. Find the single equivalent discount percentage that would result in the same final price.",
    options: ["40.8%", "45%", "38.8%", "42.8%"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following regions did the Shakas (Scythians) migrate from before entering India?",
    options: ["Southeast Asia", "Central Asia", "North Africa", "Western Europe"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What does Article 51A(b) emphasise?",
    options: ["Promoting national integration and unity", "Safeguarding public property", "Upholding and protecting the sovereignty of India", "Cherishing and following the noble ideals that inspired the national struggle for freedom"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The blood pressure recorded when the heart relaxes is called",
    options: ["pulse", "systolic", "diastolic", "venous"],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Which of the following were prominent leaders of the Extremist phase of the Indian National Movement, who emphasised Swadeshi, self-reliance, and direct action against British rule?",
    options: ["Raja Ram Mohan Roy, Ishwar Chandra Vidyasagar and MG Ranade", "Bipan Chandra Pal, Bal Gangadhar Tilak and Ashwini Kumar Dutt", "Surendranath Banerjee, Pherozeshah Mehta and Ananda Charlu", "Dadabhai Naoroji, Gopal Krishna Gokhale and MG Ranade"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What is the effect of using Ctrl + J in MS Word, and how is it distinct from Ctrl + Shift + J?",
    options: ["Both shortcuts justify text identically", "Ctrl + J centers text; Ctrl + Shift + J varies justification", "Ctrl + J left-aligns; Ctrl + Shift + J right-aligns", "Ctrl + J justifies text; Ctrl + Shift + J applies distributed justification where last line is also stretched"],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "The mean of three numbers is 15. If 2 is added to each of these numbers, what will be the new mean?",
    options: ["17", "16", "18", "15"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "What will come in place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 50 − 8 + 2 ÷ 6 × 4 = ?",
    options: ["56", "54", "57", "55"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which statutory body, established during the first phase of the Green Revolution, deals with food grains and supply chain management in India?",
    options: ["Food Corporation of India", "Food and Agriculture Organization", "Food Stack Portal", "Agricultural and Processed Food Products Export Development Authority"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which statement is correct about neutrons?",
    options: ["They have positive charge.", "They are heavier than protons.", "They are neutral.", "They have negative charge."],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. Statements: All parks are meadows. All meadows are forests. Some forests are gardens. Conclusions: (I): Some parks are gardens. (II): Some meadows are gardens.",
    options: ["Both conclusions I and II follow", "Neither conclusion I nor II follows", "Only conclusion II follows", "Only conclusion I follows"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, which of the following organisations released the Framework for Responsible and Ethical Enablement of Artificial Intelligence (FREE-AI) Committee Report, outlining 7 guiding principles for responsible AI use in the financial sector?",
    options: ["NITI Aayog", "Ministry of Finance", "Reserve Bank of India (RBI)", "Securities and Exchange Board of India (SEBI)"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 4 4 12 60 420 ?",
    options: ["3720", "3760", "3780", "3740"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "If an Age Pyramid has a wide base and is tapering rapidly upwards, what does it indicate?",
    options: ["Non-stationary population", "Stationary population", "Progressive population", "Regressive population"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In a certain code language, A + B means 'A is the mother of B' A – B means 'A is the brother of B' A x B means 'A is the wife of B' A ÷ B means 'A is the father of B' Which of the following means that S is daughter of P?",
    options: ["P x Q ÷ R – S + T", "P x Q ÷ R + S – T", "P x Q + R – S ÷ T", "P – Q ÷ R x S + T"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What was one of the reasons for including Fundamental Duties in the Constitution according to HR Gokhale?",
    options: ["To address anti-national activities and subversive agitations", "To strengthen democracy by balancing rights with duties", "To create a legal framework for taxes", "To enhance the rights of citizens"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "9 is related to 55 following a certain logic. Following the same logic, 12 is related to 73. To which of the given options is 16 related, following the same logic? (NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.)",
    options: ["98", "99", "96", "97"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following statements is INCORRECT about the Kumbh Mela?",
    options: ["The Kumbh Mela is held in Haridwar on the banks of the Ganges.", "The Kumbh Mela is held in Nasik on the banks of Godavari.", "The Kumbh Mela is held in Ujjain on the banks of Narmada.", "The Kumbh Mela is held in Prayagraj on the banks of the Ganges."],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which of the following ratios is greatest?",
    options: ["43 : 76", "38 : 51", "22 : 61", "30 : 74"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "India is divided into agroclimatic regions.",
    options: ["12", "15", "14", "11"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "India shares its land boundaries with seven countries. Which of the following does NOT share a direct land boundary with India?",
    options: ["Myanmar", "Pakistan", "Bhutan", "Tajikistan"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "If you have three variables—X, Y and Z—and want to display X vs Y and represent Z through marker size on a chart, which chart type is most appropriate in MS Excel?",
    options: ["Area Chart", "Bubble Chart", "Scatter Chart", "Line Chart"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Who among the following laid the foundation of the Kanva dynasty?",
    options: ["Vasudeva", "Menander", "Rudradaman", "Pushyamitra"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What will come in place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 60 + 15 ÷ 3 − 10 × 2 = ?",
    options: ["21", "20", "22", "19"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The Third United Nations Conference on Landlocked Developing Countries (LLDC3) opened on 5 August 2025 in which country?",
    options: ["Turkmenistan", "Kazakhstan", "Kyrgyzstan", "Uzbekistan"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A shopkeeper lists the price of a fan at 50% above its cost price and offers a 10% discount on its list price. If he earns a profit of ₹56, then what is the list price (in ₹) of the fan?",
    options: ["240", "324", "260", "493"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "As per Zoological Survey of India's 'Animal Discoveries - New Species and New Records 2023', which species is recognised as the largest existing bovine in India?",
    options: ["Gaur", "Nilgai", "Yak", "Wild water buffalo"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Who has been appointed as the first woman Vice Chancellor of the Indira Gandhi National Open University (IGNOU) on July 2025?",
    options: ["Prof. Anu Singh Lather", "Dr. Najma Akhtar", "Prof. Shashikala Wanjari", "Prof. Uma Kanjilal"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "According to the Ministry of Power, which of the following is the primary source of energy in India? (As of May 2023).",
    options: ["Solar", "Nuclear", "Thermal", "Hydroelectric"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which climate classification system is most widely used in the world?",
    options: ["Trewartha Classification", "Thornthwaite Classification", "Strahler Classification", "Koppen Classification"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which of the following numbers is divisible by 93?",
    options: ["856497", "855786", "856159", "858226"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The sides of a triangle are 189 cm, 48 cm and 195 cm. What is its area? (in cm²)",
    options: ["4532", "4509", "4501", "4536"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which is the letter-cluster pair that DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["NQ−NT", "LO−MP", "IL−JM", "JM−KN"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The ratio of the cost prices of articles X and Y is 2 : 3. A man earns a profit of 43% by selling X and loses 12% by selling Y. What is his gain/loss percentage in the entire transaction?",
    options: ["Gain, 10%", "Gain, 9.5%", "Loss, 11.5%", "Loss, 10%"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The ages of P and Q are in the ratio 5 : 9. If P's age is 25 years, then Q is how many years older than P?",
    options: ["20 years", "10 years", "15 years", "25 years"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which is the letter-cluster pair that DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["DH−DK", "NR−OS", "QU−RV", "VZ−WA"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What is China's global infrastructure initiative aimed at fostering connectivity worldwide, launched in 2013?",
    options: ["Great Wall Initiative", "Economic Belt Initiative", "Economic Corridor", "Belt and Road Initiative"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A 40 kg object is moved horizontally from point A to point B on a table. What is the work done by gravity during this movement?",
    options: ["10 J", "0 J", "98 J", "400 J"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "The number 699138 is divisible by:",
    options: ["117", "99", "102", "108"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "J, K, L, M, P and Q each scored different marks. Only two people have scored between P and K. Only one person has scored more than M. Only three people have scored between M and P. Q has scored more than L but less than J. How many people have scored less than L?",
    options: ["Four", "One", "Two", "Three"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Ajit starts from point A and drives 8 km towards east. He then takes a right turn and drives 17 km. He takes a final left turn and drives 10 km and stops at point B. Vishal starts from point P, which is 13 km east of point A, and drives 6 km towards east. He then takes a right turn and drives 17 km. He takes a final left turn and drives 1 km and stops at point Q. What is the shortest distance between point Q and point B? (All turns are 90-degree turns only.)",
    options: ["3 km", "1 km", "4 km", "2 km"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "An object of mass 8 kg is placed 7 meters above the ground. What is the energy it possesses? (Take g=10 m/s²)",
    options: ["224 J", "80 J", "56 J", "560 J"],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "LMNO is a cyclic quadrilateral such that ∠M = 102°. The tangents at L and N meet at a point P. What is the measure of ∠LPN?",
    options: ["26°", "20°", "24°", "22°"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "A, B, C, D, E, F, G and H are sitting around a square table facing the centre of the table. Some of them are sitting at the corners while some are sitting at the exact centre of the sides. E sits third to the left of B. E does not sit at the centre of any side. F sits second to the right of B. G is the immediate neighbour of D and B. H sits to the immediate left of F. C does not sit in a corner. How many people sit between D and A when counted from the left of D?",
    options: ["Four", "One", "Two", "Five"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which of the following options accurately describes how ASCII ensures backward compatibility with Unicode?",
    options: ["ASCII was revised to include all Unicode symbols beyond U+007F.", "ASCII uses 8-bit encoding identical to Unicode's full range.", "Unicode deprecated ASCII control characters entirely.", "Unicode's first 128 code points match the ASCII values exactly."],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "During the reign of which emperor was the Hawa Mahal built in Jaipur?",
    options: ["Chandra Gupta Maurya", "Ashoka", "Sawai Pratap Singh", "Rana Pratap Singh"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which HTTP status code indicates that a requested web page has been permanently moved to a new location?",
    options: ["301", "500", "404", "302"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Which of the following electron configurations is NOT possible according to the Bohr-Bury rules?",
    options: ["2, 8, 3", "2, 8, 8, 1", "2, 9, 7", "2, 8, 5"],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "A value is increased by 10% and then increased by 20%. What is the net percentage increase?",
    options: ["31", "33", "30", "32"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Container A contains 30 litres of pure milk costing ₹40 per litre, and container B contains 50 litres of pure milk costing ₹50 per litre. The entire contents are mixed together. By how much is the average cost per litre of the mixture more or less than the average cost per litre of container A's milk?",
    options: ["₹6.25 less", "₹6.25 more", "₹6.50 less", "₹6.50 more"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which among the following states launched a Clean Air Plan, India's first state-level clean air strategy grounded in scientific analysis and an airshed-based approach?",
    options: ["Karnataka", "Kerala", "Uttar Pradesh", "Maharashtra"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In the following number-pairs, the second number is obtained by applying certain mathematical operation(s) to the first number. Select the number-pair in which the numbers are related in the same way as are the numbers of the following pairs. (NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) 8, 38 11, 53",
    options: ["14, 67", "14, 68", "15, 68", "15, 67"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In a certain code, 'lion tiger cat' is coded as 'dz ph st', 'cat dog horse' is coded as 'lp jk st', and 'dog lion rat' is coded as 'ug ph jk'. What is the word 'tiger' coded as in that code? (All the codes are two letter coded only.)",
    options: ["st", "dz", "ph", "jk"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Pure ghee costs ₹86/kg. After adulterating it with vegetable oil costing ₹43/kg, a dishonest shopkeeper sells the mixture at the rate of ₹80/kg, thereby making a profit of 60%. In what ratio does he mix the two?",
    options: ["11 : 34", "3 : 38", "7 : 36", "6 : 41"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Each of A, B, C, D, E, F, and G has an exam on a different day of a week starting from Monday and ending on Sunday of the same week. A has an exam on Tuesday. Exactly three people have exams between A and D. F's exam is immediately after G's exam. Only one person has an exam between B and F. C has an exam before both B and E. E does not have an exam on Saturday or Sunday. How many people have exams after C?",
    options: ["3", "6", "5", "4"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What is the remainder when the smallest positive number that leaves a remainder of 5 upon division by each of 12, 15 and 20 is divided by 4?",
    options: ["1", "3", "0", "2"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In August 2025, Union Minister Dr Jitendra Singh inaugurated which facility in Hyderabad, marking India's first of its kind?",
    options: ["India's first Animal Cloning and Biotechnology Laboratory", "India's first Veterinary Vaccine Research Institute", "India's first Animal Genome Sequencing Center", "India's first State-of-the-Art Animal Stem Cell Biobank and Laboratory"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "This question is based on the following words. GOT HER WAR FIT In each of the words, each vowel is changed to the letter immediately following it in the English alphabetical order and each consonant is changed to the letter immediately preceding it in the English alphabetical order. In how many letter-clusters thus formed, will no vowel appear?",
    options: ["Four", "Two", "Three", "One"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which of the following courts deals with civil cases of small pecuniary stake in India?",
    options: ["Court of Subordinate Judge", "Chief Judicial Magistrate", "Court of Munsif", "Sessions Court"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In the following series, only one letter-cluster is incorrect. Select the INCORRECT letter-cluster. SAI XFN CUM HPX MUC RZH",
    options: ["CUM", "RZH", "MUC", "HPQ"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "On which of the following dates was the first session of the Rajya Sabha held?",
    options: ["3 April 1950", "26 November 1951", "13 May 1952", "26 November 1952"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In which country is the Inuvik port located, which is the gateway to Western Arctic?",
    options: ["Russia", "Greenland", "Canada", "Sweden"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A question is followed by two statements numbered I and II. You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and select the most appropriate answer. Question: Six friends, B, C, D, E, F and G, are sitting in a straight line, all facing north. Who among them is sitting at the extreme right end? Statements: (I) There are exactly four people sitting between B and E. G sits to the immediate right of E. (II) F is an immediate neighbour of C. Exactly two people sit between B and C.",
    options: ["Data in statements I and II together are sufficient to answer the question.", "Data in statement I alone is sufficient to answer the question, while data in statement II is not.", "Data in statements I and II together are not sufficient to answer the question.", "Data in statement II alone is sufficient to answer the question, while data in statement I is not."],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Rash Behari Ghosh, a leader inclined towards the Moderate wing of the Indian National Congress, presided over which two Congress sessions?",
    options: ["Calcutta (1906) and Surat (1907)", "Surat (1907) and Madras (1908)", "Bombay (1885) and Madras (1887)", "Lahore (1909) and Calcutta (1911)"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 14, 25, 47, 80, 124, ?",
    options: ["177", "179", "178", "180"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Global Tiger Day, also known as International Tiger Day, is observed every year on which day?",
    options: ["30 July", "15 July", "29 July", "25 July"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A question is followed by two statements numbered I and II. You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and decide the appropriate answer. Five people P, Q, R, S and T are sitting in a row, all facing north. Who is sitting second from the left end? Statements: I. P is sitting to the immediate right of T. P is sitting to the immediate left of S. II. Only T is sitting between P and Q.",
    options: ["Data in statement I alone is sufficient to answer the question while data in statement II is not", "Both statements I and II together are NOT sufficient to answer the question", "Both statements I and II together (and not statement I alone or statement II alone) are sufficient to answer the question", "Data in statement II alone is sufficient to answer the question while data in statement I is not"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The amount (in ₹) payable after 1 year on a principal of ₹10,000 at 6% per annum compounded half-yearly is:",
    options: ["10,600", "10,906", "10,605", "10,609"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In Slide Show, which option ensures that only a specific set of slides is played during an MS PowerPoint 2019 presentation without creating a new file?",
    options: ["Use Custom Slide Show", "Show slides: From – To range", "Loop continuously until Esc", "Browsed at a kiosk"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "From a bus depot, buses leave every 8 minutes and travel along a straight road at a speed of 24 km/hr. A traveller moving towards the depot along the same road meets the buses at regular intervals of 6 minutes. Find the speed of the traveller.",
    options: ["6 km/hr", "5 km/hr", "8 km/hr", "3 km/hr"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "As per data of 2011-2012 published in Niti Aayog Annual Report 2014-2015, which of the following states has the highest percentage of people below the poverty line?",
    options: ["Chhattisgarh", "Bihar", "Jharkhand", "Arunachal Pradesh"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In which of the following states did the Indian Army conduct a high-altitude technology demonstration exercise named 'Divya Drishti' in July 2025?",
    options: ["Arunachal Pradesh", "Kerala", "Uttarakhand", "Sikkim"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "A, B, C, D, E and F have different heights. E is taller than exactly 4 people and F is shorter than exactly 4 people. D is shorter than A but taller than C. C is not the shortest. How many people are shorter than C?",
    options: ["2", "4", "3", "1"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The main advantage of genetic variation in a population is to enhance:",
    options: ["similarity", "disease susceptibility", "survival", "reproductive speed"],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "In a certain code, 'dogs bark loud' is coded as 'xl mn vc', 'cats and dogs' is coded as 'rs tp xl', and 'bark and play' is coded as 'mn rs wz'. What is the code for 'cats' in that code? (All codes are two-letter codes.)",
    options: ["mn", "xl", "tp", "rs"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Ramanand spends 48% of his income on food, 25% on house rent, 12% on conveyance and 60% of the remaining on children's education. Find the percentage of his income left with him.",
    options: ["9%", "6%", "8.25%", "9.98%"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Refer to the following letter, number, symbol series and answer the question that follows. Counting to be done from left to right. (Left) $ T 1 and 9 Z 7 * A 0 # K @ N Z (Right) How many such numbers are there which are immediately preceded by a symbol and also immediately followed by a letter?",
    options: ["Two", "One", "Four", "None"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "If ₹10,000 becomes ₹12,100 in 2 years at compound interest compounded annually, what is the annual percentage rate of compounding?",
    options: ["8", "12", "9", "10"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The simple interest on a certain sum of money at 8% per annum for 3 years is ₹360 more than the simple interest on the same sum at 6% per annum for 3 years. Find the principal.",
    options: ["₹4,800", "₹6,000", "₹3,600", "₹7,200"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "What is the average of 6, 8, 10 and 12?",
    options: ["9", "8", "10", "7"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. Statements: No nail is a cutter. All cutters are knives. No cutter is an octopus. Conclusions: (I) No octopus is a knife. (II) Some nails are knives.",
    options: ["Only conclusion (I) follows.", "Both conclusions (I) and (II) follow.", "Only conclusion (II) follows.", "Neither conclusion (I) nor (II) follows."],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "The progressive increase in pesticide concentration at successive trophic levels is termed as:",
    options: ["biodegradation", "biomagnification", "biotransformation", "bioaccumulation"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "The radius of a right circular cone is 8 cm and its height is 15 cm. The total surface area of the cone is:",
    options: ["184π cm²", "136π cm²", "200π cm²", "64π cm²"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "A boat travels downstream at a speed of 25 km/hr and upstream at a speed of 15 km/hr. What is the speed of the stream?",
    options: ["4 km/hr", "5 km/hr", "6 km/hr", "8 km/hr"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In the following series, only one letter-cluster is incorrect. Select the INCORRECT letter-cluster. WOG ASK EWO IAS MEV QIA",
    options: ["EWO", "MEV", "QIA", "IAS"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Laksh starts from point A and drives 7 km towards east. He then takes a right turn and drives 12 km. He takes a final left turn and drives 6 km and stops at point B. Vinod starts from point P, which is 16 km east of Point A, and drives 4 km towards east. He then takes a right turn and drives 12 km. He takes a final right turn and drives 3 km and stops at Point Q. What is the shortest distance between Point Q and Point B? (All turns are 90 degree turns only.)",
    options: ["5 km", "6 km", "3 km", "4 km"],
    correct: 3,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Eight people are sitting in two parallel rows containing 4 people each in such a way that there is equal distance between adjacent persons. In row 1, A, D, G and F are seated and all of them are facing south. In row 2, P, R, N and Z are seated and all of them are facing north. Thus, each person faces another person from the other row. Z sits third to the left of R. The one facing F is an immediate neighbour of R. A sits at some place to the right of F and is not facing P. D sits third to the right of G. Who amongst the following faces N?",
    options: ["P", "G", "A", "Z"],
    correct: 2,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 9, 25, 57, 105, 169, ?",
    options: ["248", "247", "249", "250"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "In the context of the Revolt of 1857, what did the General Service Enlistment Act of 1856 require of sepoys?",
    options: ["Restriction on marrying without the permission of British officers", "Mandatory conversion of sepoys to Christianity before joining service", "Prohibition on wearing religious symbols such as caste marks or beards", "Compulsory overseas service, violating the religious beliefs of some sepoys"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In this question, a statement is given followed by two courses of action, numbered I and II. You must assume everything in the statement to be true, and on the basis of the information given in the statement, decide which of the given courses of action logically follow(s) for pursuing. Statement: Many students in rural schools fail to clear the basic reading and writing tests due to lack of trained teachers and poor infrastructure. Courses of Action: I. Immediate recruitment and training of teachers should be carried out in rural areas. II. All students failing the tests should be expelled from schools to maintain quality.",
    options: ["Neither I nor II follows", "Only II follows", "Both I and II follow", "Only I follows"],
    correct: 3,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "Which letter-cluster should replace # and % so that the pattern and relationship followed between the letter-cluster pair on the left side of :: is the same as that on the right side of ::? # : NVS :: JRO : %",
    options: ["# = MUR, % = KSP", "# = MUS, % = KSP", "# = MUR, % = KSO", "# = MUR, % = KRP"],
    correct: 0,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, researchers demonstrated that genetically engineered Escherichia coli (E. coli) bacteria can function as which of the following, directly interfacing with electronics?",
    options: ["Self-powered chemical sensors", "Wireless energy storage units", "Microbial fuel cells for electricity generation", "Bio-fueled medical implants"],
    correct: 0,
    subject: "General Science",
    marks: 1
  },
  {
    text: "A shop offers three successive discounts of 10%, 15% and 20% on a product. Find the single equivalent discount percentage that would result in the same final price.",
    options: ["40.8%", "45%", "38.8%", "42.8%"],
    correct: 2,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following regions did the Shakas (Scythians) migrate from before entering India?",
    options: ["Southeast Asia", "Central Asia", "North Africa", "Western Europe"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What does Article 51A(b) emphasise?",
    options: ["Promoting national integration and unity", "Safeguarding public property", "Upholding and protecting the sovereignty of India", "Cherishing and following the noble ideals that inspired the national struggle for freedom"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "The blood pressure recorded when the heart relaxes is called",
    options: ["pulse", "systolic", "diastolic", "venous"],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Which of the following were prominent leaders of the Extremist phase of the Indian National Movement, who emphasised Swadeshi, self-reliance, and direct action against British rule?",
    options: ["Raja Ram Mohan Roy, Ishwar Chandra Vidyasagar and MG Ranade", "Bipan Chandra Pal, Bal Gangadhar Tilak and Ashwini Kumar Dutt", "Surendranath Banerjee, Pherozeshah Mehta and Ananda Charlu", "Dadabhai Naoroji, Gopal Krishna Gokhale and MG Ranade"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What is the effect of using Ctrl + J in MS Word, and how is it distinct from Ctrl + Shift + J?",
    options: ["Both shortcuts justify text identically", "Ctrl + J centers text; Ctrl + Shift + J varies justification", "Ctrl + J left-aligns; Ctrl + Shift + J right-aligns", "Ctrl + J justifies text; Ctrl + Shift + J applies distributed justification where last line is also stretched"],
    correct: 3,
    subject: "General Science",
    marks: 1
  },
  {
    text: "The mean of three numbers is 15. If 2 is added to each of these numbers, what will be the new mean?",
    options: ["17", "16", "18", "15"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "What will come in place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 50 − 8 + 2 ÷ 6 × 4 = ?",
    options: ["56", "54", "57", "55"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which statutory body, established during the first phase of the Green Revolution, deals with food grains and supply chain management in India?",
    options: ["Food Corporation of India", "Food and Agriculture Organization", "Food Stack Portal", "Agricultural and Processed Food Products Export Development Authority"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which statement is correct about neutrons?",
    options: ["They have positive charge.", "They are heavier than protons.", "They are neutral.", "They have negative charge."],
    correct: 2,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. Statements: All parks are meadows. All meadows are forests. Some forests are gardens. Conclusions: (I): Some parks are gardens. (II): Some meadows are gardens.",
    options: ["Both conclusions I and II follow", "Neither conclusion I nor II follows", "Only conclusion II follows", "Only conclusion I follows"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "In August 2025, which of the following organisations released the Framework for Responsible and Ethical Enablement of Artificial Intelligence (FREE-AI) Committee Report, outlining 7 guiding principles for responsible AI use in the financial sector?",
    options: ["NITI Aayog", "Ministry of Finance", "Reserve Bank of India (RBI)", "Securities and Exchange Board of India (SEBI)"],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What should come in place of the question mark (?) in the given series? 4 4 12 60 420 ?",
    options: ["3720", "3760", "3780", "3740"],
    correct: 0,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "If an Age Pyramid has a wide base and is tapering rapidly upwards, what does it indicate?",
    options: ["Non-stationary population", "Stationary population", "Progressive population", "Regressive population"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "In a certain code language, A + B means 'A is the mother of B' A – B means 'A is the brother of B' A x B means 'A is the wife of B' A ÷ B means 'A is the father of B' Which of the following means that S is daughter of P?",
    options: ["P x Q ÷ R – S + T", "P x Q ÷ R + S – T", "P x Q + R – S ÷ T", "P – Q ÷ R x S + T"],
    correct: 1,
    subject: "Reasoning",
    marks: 1
  },
  {
    text: "What was one of the reasons for including Fundamental Duties in the Constitution according to HR Gokhale?",
    options: ["To address anti-national activities and subversive agitations", "To strengthen democracy by balancing rights with duties", "To create a legal framework for taxes", "To enhance the rights of citizens"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "9 is related to 55 following a certain logic. Following the same logic, 12 is related to 73. To which of the given options is 16 related, following the same logic? (NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.)",
    options: ["98", "99", "96", "97"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "Which of the following statements is INCORRECT about the Kumbh Mela?",
    options: ["The Kumbh Mela is held in Haridwar on the banks of the Ganges.", "The Kumbh Mela is held in Nasik on the banks of Godavari.", "The Kumbh Mela is held in Ujjain on the banks of Narmada.", "The Kumbh Mela is held in Prayagraj on the banks of the Ganges."],
    correct: 2,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "Which of the following ratios is greatest?",
    options: ["43 : 76", "38 : 51", "22 : 61", "30 : 74"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "India is divided into agroclimatic regions.",
    options: ["12", "15", "14", "11"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "India shares its land boundaries with seven countries. Which of the following does NOT share a direct land boundary with India?",
    options: ["Myanmar", "Pakistan", "Bhutan", "Tajikistan"],
    correct: 3,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "If you have three variables—X, Y and Z—and want to display X vs Y and represent Z through marker size on a chart, which chart type is most appropriate in MS Excel?",
    options: ["Area Chart", "Bubble Chart", "Scatter Chart", "Line Chart"],
    correct: 1,
    subject: "General Science",
    marks: 1
  },
  {
    text: "Who among the following laid the foundation of the Kanva dynasty?",
    options: ["Vasudeva", "Menander", "Rudradaman", "Pushyamitra"],
    correct: 0,
    subject: "General Awareness",
    marks: 1
  },
  {
    text: "What will come in place of the question mark (?) in the following equation, if '+' and '−' are interchanged and '×' and '÷' are interchanged? 60 + 15 ÷ 3 − 10 × 2 = ?",
    options: ["21", "20", "22", "19"],
    correct: 1,
    subject: "Mathematics",
    marks: 1
  },
  {
    text: "The Third United Nations Conference on Landlocked Developing Countries (LLDC3) opened on 5 August 2025 in which country?",
    options: ["Turkmenistan", "Kazakhstan", "Kyrgyzstan", "Uzbekistan"],
    correct: 1,
    subject: "General Awareness",
    marks: 1
  }
  // Add more questions here...
];

try {
  // Read the current mocktests.json
  const mockTests = JSON.parse(fs.readFileSync('./mocktests.json', 'utf8'));

  // Find the NTPC test
  const ntpcTestIndex = mockTests.findIndex(test => test._id === 'rrb_ntpc_2025');

  if (ntpcTestIndex === -1) {
    console.log('NTPC test not found!');
    process.exit(1);
  }

  const ntpcTest = mockTests[ntpcTestIndex];
  const currentQuestionCount = ntpcTest.questions.length;

  console.log(`Current NTPC test has ${currentQuestionCount} questions`);

  // Add new questions with proper IDs
  newNtpcQuestions.forEach((question, index) => {
    ntpcTest.questions.push({
      id: currentQuestionCount + index + 1,
      text: question.text,
      options: question.options,
      correct: question.correct,
      subject: question.subject,
      marks: question.marks
    });
  });

  // Update total questions and marks
  ntpcTest.totalQuestions = ntpcTest.questions.length;
  ntpcTest.totalMarks = ntpcTest.questions.length; // Assuming 1 mark per question

  // Write back to file
  fs.writeFileSync('./mocktests.json', JSON.stringify(mockTests, null, 2));

  console.log(`Added ${newNtpcQuestions.length} questions to NTPC mock test`);
  console.log(`Total questions now: ${ntpcTest.totalQuestions}`);

} catch (error) {
  console.error('Error adding questions:', error);
}
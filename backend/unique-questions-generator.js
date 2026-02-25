import fs from 'fs';

// Comprehensive unique question bank for each exam
const uniqueQuestions = {
  upsc: {
    polity: [
      {text: "Which Article abolishes untouchability?", options: ["Article 14", "Article 15", "Article 17", "Article 19"], correct: 2},
      {text: "42nd Amendment added which words to Preamble?", options: ["Socialist, Secular, Integrity", "Democratic, Republic", "Justice, Liberty", "Fraternity, Unity"], correct: 0},
      {text: "Which Schedule deals with Anti-Defection?", options: ["9th", "10th", "11th", "12th"], correct: 1},
      {text: "Finance Commission is constituted under?", options: ["Article 280", "Article 356", "Article 370", "Article 324"], correct: 0},
      {text: "Right to Constitutional Remedies is under?", options: ["Article 19", "Article 21", "Article 32", "Article 356"], correct: 2},
      {text: "President can be impeached under?", options: ["Article 56", "Article 61", "Article 75", "Article 124"], correct: 1},
      {text: "How many members nominated to Rajya Sabha?", options: ["10", "12", "14", "15"], correct: 1},
      {text: "Directive Principles are in which Part?", options: ["Part II", "Part III", "Part IV", "Part V"], correct: 2},
      {text: "Emergency provisions are in which Part?", options: ["Part XVI", "Part XVII", "Part XVIII", "Part XIX"], correct: 2},
      {text: "Fundamental Duties added by which Amendment?", options: ["42nd", "44th", "52nd", "61st"], correct: 0},
      {text: "Which Article deals with Freedom of Speech?", options: ["Article 14", "Article 19", "Article 21", "Article 32"], correct: 1},
      {text: "Panchayati Raj is in which Schedule?", options: ["9th", "10th", "11th", "12th"], correct: 2},
      {text: "Urban Local Bodies in which Schedule?", options: ["9th", "10th", "11th", "12th"], correct: 3},
      {text: "Money Bill can be introduced only in?", options: ["Lok Sabha", "Rajya Sabha", "Both Houses", "State Legislature"], correct: 0},
      {text: "Supreme Court judges retire at age?", options: ["60", "62", "65", "70"], correct: 2},
      {text: "High Court judges retire at age?", options: ["60", "62", "65", "70"], correct: 1},
      {text: "CAG is appointed by?", options: ["President", "Prime Minister", "Parliament", "Chief Justice"], correct: 0},
      {text: "Election Commission members appointed by?", options: ["President", "Prime Minister", "Parliament", "Chief Justice"], correct: 0},
      {text: "Which Article deals with Right to Education?", options: ["Article 19", "Article 21", "Article 21A", "Article 32"], correct: 2},
      {text: "Concurrent List has how many subjects?", options: ["47", "52", "61", "97"], correct: 1}
    ],
    geography: [
      {text: "Kosi river is known as?", options: ["Sorrow of Bihar", "Sorrow of Bengal", "Sorrow of Assam", "Sorrow of UP"], correct: 0},
      {text: "Tropic of Cancer passes through states?", options: ["6", "7", "8", "9"], correct: 2},
      {text: "Largest freshwater lake in India?", options: ["Dal Lake", "Wular Lake", "Chilika Lake", "Sambhar Lake"], correct: 1},
      {text: "Western Ghats are also known as?", options: ["Sahyadri", "Vindhyas", "Aravalli", "Satpura"], correct: 0},
      {text: "Deccan Plateau bounded by?", options: ["Himalayas-Vindhyas", "Western-Eastern Ghats", "Aravalli-Satpura", "Nilgiris-Cardamom"], correct: 1},
      {text: "Longest river in India?", options: ["Ganga", "Godavari", "Brahmaputra", "Yamuna"], correct: 0},
      {text: "Highest peak in India?", options: ["K2", "Kanchenjunga", "Nanda Devi", "Kamet"], correct: 1},
      {text: "Largest state by area?", options: ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"], correct: 2},
      {text: "Smallest state by area?", options: ["Goa", "Sikkim", "Tripura", "Manipur"], correct: 0},
      {text: "Largest delta in world?", options: ["Nile Delta", "Sundarbans Delta", "Mississippi Delta", "Mekong Delta"], correct: 1},
      {text: "Chilika Lake is in which state?", options: ["Andhra Pradesh", "Odisha", "West Bengal", "Tamil Nadu"], correct: 1},
      {text: "Sambhar Lake is in which state?", options: ["Gujarat", "Rajasthan", "Haryana", "Punjab"], correct: 1},
      {text: "Highest waterfall in India?", options: ["Jog Falls", "Kunchikal Falls", "Dudhsagar Falls", "Nohkalikai Falls"], correct: 1},
      {text: "Thar Desert is also called?", options: ["Great Indian Desert", "Cold Desert", "Rain Shadow Desert", "Coastal Desert"], correct: 0},
      {text: "Eastern Ghats meet Western Ghats at?", options: ["Nilgiri Hills", "Cardamom Hills", "Anaimalai Hills", "Palni Hills"], correct: 0},
      {text: "Largest mangrove forest in India?", options: ["Sundarbans", "Bhitarkanika", "Pichavaram", "Godavari Delta"], correct: 0},
      {text: "Southernmost point of India?", options: ["Kanyakumari", "Indira Point", "Point Calimere", "Dhanushkodi"], correct: 1},
      {text: "Northernmost point of India?", options: ["Siachen Glacier", "Indira Col", "Karakoram Pass", "Nathula Pass"], correct: 1},
      {text: "Standard Meridian of India passes through?", options: ["Allahabad", "Delhi", "Mumbai", "Kolkata"], correct: 0},
      {text: "India lies in which hemisphere?", options: ["Northern-Eastern", "Northern-Western", "Southern-Eastern", "Southern-Western"], correct: 0}
    ],
    history: [
      {text: "First Governor-General of independent India?", options: ["Lord Mountbatten", "C. Rajagopalachari", "Dr. Rajendra Prasad", "Jawaharlal Nehru"], correct: 0},
      {text: "Indian National Congress founded by?", options: ["A.O. Hume", "Dadabhai Naoroji", "Bal Gangadhar Tilak", "Gopal Krishna Gokhale"], correct: 0},
      {text: "Battle of Plassey fought in?", options: ["1757", "1764", "1857", "1947"], correct: 0},
      {text: "Dandi March undertaken in?", options: ["1928", "1930", "1932", "1942"], correct: 1},
      {text: "First Indian to win Nobel Prize?", options: ["C.V. Raman", "Rabindranath Tagore", "Mother Teresa", "Amartya Sen"], correct: 1},
      {text: "Jallianwala Bagh massacre in?", options: ["1917", "1919", "1921", "1923"], correct: 1},
      {text: "Quit India Movement launched in?", options: ["1940", "1942", "1945", "1947"], correct: 1},
      {text: "Battle of Buxar fought in?", options: ["1757", "1764", "1857", "1947"], correct: 1},
      {text: "First Battle of Panipat in?", options: ["1526", "1556", "1761", "1857"], correct: 0},
      {text: "Second Battle of Panipat in?", options: ["1526", "1556", "1761", "1857"], correct: 1}
    ]
  }
};

console.log('Unique questions loaded successfully!');

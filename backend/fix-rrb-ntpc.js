import fs from 'fs';

const mockTests = JSON.parse(fs.readFileSync('./mocktests.json', 'utf8'));
const rrbIndex = mockTests.findIndex(t => t._id === 'rrb_ntpc_2025');

if (rrbIndex === -1) {
  console.log('RRB NTPC not found');
  process.exit(1);
}

// Create 100 proper questions
const questions = [];
const subjects = [
  { name: 'Mathematics', count: 30 },
  { name: 'General Awareness', count: 30 },
  { name: 'Reasoning', count: 20 },
  { name: 'General Science', count: 20 }
];

let qId = 1;

// Mathematics Questions
const mathQuestions = [
  "If 20% of a number is 50, what is 40% of that number?|80,100,120,150|1",
  "The average of 5 consecutive numbers is 18. What is the largest number?|18,19,20,21|2",
  "A train travels 120 km in 2 hours. What is its speed in m/s?|16.67,33.33,60,120|0",
  "If the ratio of boys to girls is 3:2 and there are 15 boys, how many girls are there?|8,10,12,15|1",
  "What is 15% of 200?|25,30,35,40|1",
  "A shopkeeper gives 10% discount. If marked price is ₹500, what is selling price?|₹400,₹450,₹475,₹490|1",
  "The sum of two numbers is 50 and their difference is 10. What is the larger number?|25,30,35,40|1",
  "If 3x + 5 = 20, what is the value of x?|3,4,5,6|2",
  "What is the area of a rectangle with length 12 cm and width 8 cm?|20 sq cm,40 sq cm,96 sq cm,120 sq cm|2",
  "The perimeter of a square is 40 cm. What is its area?|100 sq cm,80 sq cm,64 sq cm,40 sq cm|0",
  "If a number is increased by 25%, it becomes 75. What was the original number?|50,55,60,65|2",
  "The simple interest on ₹1000 for 2 years at 5% per annum is?|₹50,₹100,₹150,₹200|1",
  "What is the LCM of 12 and 18?|36,54,72,108|0",
  "What is the HCF of 24 and 36?|6,8,12,18|2",
  "If 5 men can complete a work in 10 days, how many days will 10 men take?|2,5,15,20|1",
  "What is 25% of 80?|15,20,25,30|1",
  "A train 100m long crosses a pole in 10 seconds. What is its speed in km/h?|10,20,36,50|2",
  "The average of 10, 20, 30, 40 is?|20,25,30,35|1",
  "If x² = 64, what is x?|6,7,8,9|2",
  "What is 30% of 150?|35,40,45,50|2",
  "The sum of angles in a triangle is?|90°,180°,270°,360°|1",
  "If a:b = 2:3 and b:c = 4:5, what is a:c?|8:15,2:5,3:5,4:15|0",
  "What is the square root of 144?|10,11,12,13|2",
  "If 2x - 3 = 7, what is x?|3,4,5,6|2",
  "The circumference of a circle with radius 7 cm is? (π = 22/7)|22 cm,44 cm,66 cm,88 cm|1",
  "What is 10% of 500?|25,50,75,100|1",
  "If the cost price is ₹100 and selling price is ₹120, what is the profit %?|10%,15%,20%,25%|2",
  "What is the value of 5³?|15,25,75,125|3",
  "The area of a circle with radius 7 cm is? (π = 22/7)|44 sq cm,88 sq cm,154 sq cm,308 sq cm|2",
  "If 4x + 8 = 32, what is x?|4,5,6,7|2"
];

// General Awareness Questions
const gaQuestions = [
  "Who is known as the Father of Indian Railways?|Lord Dalhousie,Lord Curzon,Lord Mountbatten,Lord Ripon|0",
  "When was Indian Railways nationalized?|1947,1950,1951,1952|1",
  "What is the headquarters of Indian Railways?|Mumbai,Delhi,Kolkata,Chennai|1",
  "Which is the longest railway platform in India?|Gorakhpur,Kharagpur,Howrah,New Delhi|0",
  "What is the gauge of Indian Railways' broad gauge?|1435 mm,1676 mm,1000 mm,762 mm|1",
  "Who is the current Railway Minister of India?|Ashwini Vaishnaw,Piyush Goyal,Suresh Prabhu,Mamata Banerjee|0",
  "Which is the first railway line in India?|Mumbai to Thane,Delhi to Agra,Kolkata to Raniganj,Chennai to Bangalore|0",
  "What is the capital of India?|Mumbai,New Delhi,Kolkata,Chennai|1",
  "Who is the President of India?|Droupadi Murmu,Ram Nath Kovind,Pranab Mukherjee,APJ Abdul Kalam|0",
  "Which river is known as the Ganga of the South?|Krishna,Godavari,Kaveri,Narmada|2",
  "What is the currency of India?|Dollar,Rupee,Pound,Euro|1",
  "Which is the largest state in India by area?|Maharashtra,Rajasthan,Madhya Pradesh,Uttar Pradesh|1",
  "When did India gain independence?|1945,1946,1947,1948|2",
  "Who wrote the Indian National Anthem?|Rabindranath Tagore,Bankim Chandra,Sarojini Naidu,Subhash Chandra Bose|0",
  "Which is the highest mountain peak in India?|K2,Kanchenjunga,Nanda Devi,Mount Everest|1",
  "What is the national animal of India?|Lion,Tiger,Elephant,Peacock|1",
  "Which city is known as the Pink City?|Jaipur,Jodhpur,Udaipur,Bikaner|0",
  "Who is known as the Father of the Nation?|Jawaharlal Nehru,Mahatma Gandhi,Sardar Patel,Subhash Chandra Bose|1",
  "Which is the longest river in India?|Ganga,Yamuna,Brahmaputra,Godavari|0",
  "What is the national bird of India?|Parrot,Peacock,Eagle,Sparrow|1",
  "Which planet is known as the Red Planet?|Venus,Mars,Jupiter,Saturn|1",
  "Who invented the telephone?|Thomas Edison,Alexander Graham Bell,Nikola Tesla,Guglielmo Marconi|1",
  "What is the boiling point of water?|90°C,100°C,110°C,120°C|1",
  "Which gas is most abundant in Earth's atmosphere?|Oxygen,Nitrogen,Carbon Dioxide,Hydrogen|1",
  "Who discovered gravity?|Albert Einstein,Isaac Newton,Galileo,Stephen Hawking|1",
  "What is the speed of light?|3×10⁸ m/s,3×10⁶ m/s,3×10⁷ m/s,3×10⁹ m/s|0",
  "Which vitamin is produced when skin is exposed to sunlight?|Vitamin A,Vitamin B,Vitamin C,Vitamin D|3",
  "What is the chemical formula of water?|H2O,CO2,O2,H2O2|0",
  "Who was the first Prime Minister of India?|Mahatma Gandhi,Jawaharlal Nehru,Sardar Patel,Rajendra Prasad|1",
  "Which is the smallest state in India by area?|Goa,Sikkim,Tripura,Nagaland|0"
];

// Reasoning Questions
const reasoningQuestions = [
  "Find the odd one out: 2, 4, 6, 9, 10|2,4,9,10|2",
  "If BOOK is coded as CPPL, how is DOOR coded?|EPPS,DPPR,EPPQ,CPPR|0",
  "Complete the series: 2, 6, 12, 20, ?|28,30,32,34|1",
  "If A=1, B=2, C=3, what is the value of CAB?|312,321,123,213|0",
  "Find the missing number: 3, 9, 27, ?|54,72,81,90|2",
  "Which number comes next: 1, 4, 9, 16, ?|20,24,25,30|2",
  "If TRAIN is coded as 27195, how is RAIN coded?|2195,7195,1952,9521|0",
  "Find the odd one: Dog, Cat, Cow, Lion, Tiger|Dog,Cat,Cow,Lion|2",
  "Complete: ACE, BDF, CEG, ?|DFH,DEF,CFH,EGI|0",
  "If 5+3=28, 9+1=810, 8+6=214, then 5+4=?|19,91,45,54|0",
  "Find the next: AB, CD, EF, ?|GH,FG,HI,IJ|0",
  "If Monday is 2 days after Sunday, what day is 3 days before Friday?|Monday,Tuesday,Wednesday,Thursday|1",
  "Complete the pattern: 5, 10, 20, 40, ?|60,70,80,90|2",
  "Find the odd one: 11, 13, 17, 19, 21|11,13,19,21|3",
  "If APPLE is coded as BQQMF, how is MANGO coded?|NBOHP,NBOHO,MBNHP,NBOPH|0",
  "Complete: 1, 1, 2, 3, 5, 8, ?|11,12,13,14|2",
  "Find the missing: 7, 14, 28, 56, ?|84,96,112,120|2",
  "If CAT = 24, DOG = 26, what is RAT?|28,30,32,34|1",
  "Complete: Z, Y, X, W, ?|V,U,T,S|0",
  "Find the odd one: Square, Rectangle, Triangle, Circle, Cube|Square,Triangle,Circle,Cube|3"
];

// General Science Questions
const scienceQuestions = [
  "What is the chemical symbol for Gold?|Go,Gd,Au,Ag|2",
  "Which organ pumps blood in the human body?|Liver,Heart,Kidney,Lungs|1",
  "What is the SI unit of force?|Joule,Newton,Watt,Pascal|1",
  "Which gas do plants absorb from the atmosphere?|Oxygen,Nitrogen,Carbon Dioxide,Hydrogen|2",
  "What is the powerhouse of the cell?|Nucleus,Mitochondria,Ribosome,Chloroplast|1",
  "What is the atomic number of Carbon?|4,6,8,12|1",
  "Which planet is closest to the Sun?|Venus,Earth,Mercury,Mars|2",
  "What is the pH value of pure water?|5,6,7,8|2",
  "Which metal is liquid at room temperature?|Iron,Mercury,Gold,Silver|1",
  "What is the main component of natural gas?|Ethane,Propane,Methane,Butane|2",
  "Which vitamin is also known as Ascorbic Acid?|Vitamin A,Vitamin B,Vitamin C,Vitamin D|2",
  "What is the hardest natural substance on Earth?|Gold,Iron,Diamond,Platinum|2",
  "Which blood group is known as universal donor?|A+,B+,AB+,O-|3",
  "What is the normal human body temperature in Celsius?|35°C,36°C,37°C,38°C|2",
  "Which gas is used in fire extinguishers?|Oxygen,Nitrogen,Carbon Dioxide,Hydrogen|2",
  "What is the study of earthquakes called?|Geology,Seismology,Meteorology,Oceanography|1",
  "Which is the largest organ in the human body?|Liver,Brain,Skin,Heart|2",
  "What is the chemical formula of common salt?|NaCl,KCl,CaCl2,MgCl2|0",
  "Which force keeps planets in orbit around the Sun?|Magnetic,Gravitational,Electric,Nuclear|1",
  "What is the process by which plants make food?|Respiration,Photosynthesis,Digestion,Fermentation|1"
];

// Parse and create questions
[mathQuestions, gaQuestions, reasoningQuestions, scienceQuestions].forEach((qSet, idx) => {
  const subjectName = subjects[idx].name;
  qSet.forEach(q => {
    const [text, opts, correct] = q.split('|');
    questions.push({
      id: qId++,
      text,
      options: opts.split(','),
      correct: parseInt(correct),
      subject: subjectName,
      marks: 1
    });
  });
});

mockTests[rrbIndex].questions = questions;
mockTests[rrbIndex].totalQuestions = 100;
mockTests[rrbIndex].totalMarks = 100;

fs.writeFileSync('./mocktests.json', JSON.stringify(mockTests, null, 2));
console.log('✅ RRB NTPC updated with 100 unique questions!');

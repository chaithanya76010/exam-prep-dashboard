import fs from 'fs';

const sampleQuestions = {
  polity: {"text": "Which Article deals with abolition of untouchability?", "options": ["Article 14", "Article 15", "Article 17", "Article 19"], "correct": 2, "subject": "Polity", "marks": 2},
  math: {"text": "What is 15% of 200?", "options": ["20", "25", "30", "35"], "correct": 2, "subject": "Mathematics", "marks": 2},
  english: {"text": "Synonym of 'EPHEMERAL':", "options": ["Permanent", "Transient", "Eternal", "Lasting"], "correct": 1, "subject": "English", "marks": 2},
  gk: {"text": "The first woman PM of India was?", "options": ["Indira Gandhi", "Pratibha Patil", "Sonia Gandhi", "Sarojini Naidu"], "correct": 0, "subject": "General Knowledge", "marks": 2}
};

const generateQuestions = (count, type, marks) => {
  const questions = [];
  const templates = [sampleQuestions.polity, sampleQuestions.math, sampleQuestions.english, sampleQuestions.gk];
  for (let i = 0; i < count; i++) {
    const template = templates[i % templates.length];
    questions.push({
      id: i + 1,
      ...template,
      marks: marks
    });
  }
  return questions;
};

const tests = [
  {_id: "upsc_ias_2025", name: "UPSC IAS Prelims 2025", examType: "UPSC", duration: 7200, totalMarks: 2025, totalQuestions: 100, questions: generateQuestions(20, "mixed", 2)},
  {_id: "nda_2025", name: "NDA 2025 Mock Test", examType: "NDA", duration: 9000, totalMarks: 1800, totalQuestions: 270, questions: generateQuestions(15, "mixed", 2.5)},
  {_id: "cds_2025", name: "CDS 2025 Mock Test", examType: "CDS", duration: 7200, totalMarks: 600, totalQuestions: 120, questions: generateQuestions(15, "mixed", 1)},
  {_id: "ssc_cgl_2025", name: "SSC CGL Tier 1 Mock Test", examType: "SSC", duration: 3600, totalMarks: 590, totalQuestions: 100, questions: generateQuestions(15, "mixed", 2)},
  {_id: "ssc_chsl_2025", name: "SSC CHSL Mock Test", examType: "SSC", duration: 3600, totalMarks: 380, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "ssc_mts_2025", name: "SSC MTS Mock Test", examType: "SSC", duration: 5400, totalMarks: 200, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "rrb_ntpc_2025", name: "RRB NTPC Mock Test", examType: "Railway", duration: 5400, totalMarks: 220, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "rrb_group_d_2025", name: "RRB Group D Mock Test", examType: "Railway", duration: 5400, totalMarks: 100, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "rrb_je_2025", name: "RRB JE Mock Test", examType: "Railway", duration: 5400, totalMarks: 250, totalQuestions: 100, questions: generateQuestions(10, "mixed", 2)},
  {_id: "sbi_po_2025", name: "SBI PO Prelims Mock Test", examType: "Banking", duration: 3600, totalMarks: 400, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "ibps_po_2025", name: "IBPS PO Prelims Mock Test", examType: "Banking", duration: 3600, totalMarks: 450, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "sbi_clerk_2025", name: "SBI Clerk Prelims Mock Test", examType: "Banking", duration: 3600, totalMarks: 300, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "ibps_clerk_2025", name: "IBPS Clerk Prelims Mock Test", examType: "Banking", duration: 3600, totalMarks: 300, totalQuestions: 100, questions: generateQuestions(10, "mixed", 1)},
  {_id: "ssc_gd_2025", name: "SSC GD Constable Mock Test", examType: "Police", duration: 3600, totalMarks: 160, totalQuestions: 80, questions: generateQuestions(10, "mixed", 2)},
  {_id: "gate_2025", name: "GATE Mock Test", examType: "GATE", duration: 10800, totalMarks: 100, totalQuestions: 65, questions: generateQuestions(10, "mixed", 1)},
  {_id: "ctet_2025", name: "CTET Mock Test", examType: "CTET", duration: 9000, totalMarks: 150, totalQuestions: 150, questions: generateQuestions(10, "mixed", 1)}
];

tests.forEach(test => {
  test.createdBy = "507f1f77bcf86cd799439012";
  test.createdAt = "2026-02-18T06:25:52.476Z";
});

fs.writeFileSync('mocktests.json', JSON.stringify(tests, null, 2));
console.log('Mock tests generated successfully!');

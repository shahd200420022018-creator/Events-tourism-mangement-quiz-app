import React, { useState } from "react";

// --- 1. محتوى المحاضرة المنظم (ملخص شامل في نقاط) ---
const lectureContent = {
  title: "المحاضرة الأولى: تاريخ الأحداث وأهميتها",
  summary: [
    {
      subtitle: "📌 نشأة وتطور الأحداث",
      points: [
        "تنظيم الأحداث قديم جداً، كاليونانيين والرومان (الألعاب الأولمبية القديمة).",
        "تطورت الأحداث من احتفالات دينية ومجتمعية إلى أداة أساسية للتنمية السياحية والاقتصادية.",
        "تمثل المهرجانات وسيلة ناجحة لتنشيط المبيعات وتحسين الصورة الذهنية للمقصد السياحي."
      ]
    },
    {
      subtitle: "📌 مفاهيم أساسية",
      points: [
        "الحدث (Event): واقعة مؤقتة تحدث في فترة معينة.",
        "الأحداث المخططة: أحداث لها بداية ونهاية محددة سلفاً وكل حدث فريد من نوعه.",
        "الأحداث الخاصة (Special Events): لحظة فريدة يتم الاحتفال بها لتلبية احتياجات محددة خارج النطاق العادي.",
        "سياحة الأحداث: تخطيط منهجي وتطوير وتسويق للمهرجانات كعوامل جذب سياحي وصانعي صورة."
      ]
    },
    {
      subtitle: "📌 أهداف وأدوار سياحة الأحداث",
      points: [
        "أدوار أساسية: عامل جذب، عامل منعش، محفز للتسويق، وصانع انطباع وصورة ذهنية.",
        "الأهداف: محاربة الصورة السلبية، جذب الاستثمارات، إطالة الموسم السياحي، وزيادة إنفاق الزائر.",
        "أهمية اقتصادية: أداة هامة للتنمية، توسيع النشاط السياحي، واستمرارية التفاعل الحضاري."
      ]
    }
  ]
};

// --- 2. أسئلة الاختبار التفاعلي ---
const quizQuestions = [
  {
    question: "أي من المصطلحات التالية يعبر عن 'تخطيط منهجي وتطوير وتسويق للمهرجانات كعوامل جذب سياحي'؟",
    options: ["الأحداث العشوائية", "سياحة الأحداث", "السياحة العلاجية", "الأحداث الرياضية فقط"],
    correctAnswer: 1,
    explanation: "سياحة الأحداث تُعرف بأنها تخطيط وتطوير المهرجانات والأحداث الخاصة لتكون مناطق جذب ومحفزات للنمو الاقتصادي."
  },
  {
    question: "من أهداف سياحة الأحداث الرئيسية:",
    options: ["تقصير الموسم السياحي", "تقليل إنفاق الزوار", "محاربة الصورة السلبية للمقصد", "إلغاء التراث المحلي"],
    correctAnswer: 2,
    explanation: "من أهم أهداف سياحة الأحداث محاربة الصور السلبية، بناء صورة إيجابية، وإطالة الموسم السياحي."
  },
  {
    question: "الأحداث التي لها بداية ونهاية محددة وكل حدث فيها يعتبر فريداً من نوعه تسمى:",
    options: ["الأحداث المخططة", "الأحداث الروتينية", "الأحداث اليومية", "الأحداث الدائمة"],
    correctAnswer: 0,
    explanation: "الأحداث المخططة هي أحداث مؤقتة تنبع من مزيج من الإدارة والبرنامج والناس، وتكون فريدة من نوعها."
  }
];

export default function EventTourismApp() {
  const [currentView, setCurrentView] = useState("home"); // home, lecture, quiz, result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // دوال التنقل
  const startLecture = () => setCurrentView("lecture");
  const startQuiz = () => {
    setCurrentView("quiz");
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const handleAnswer = (index) => {
    if (selectedOption !== null) return; // منع الإجابة مرتين
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setCurrentView("result");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans p-6 flex justify-center items-center" dir="rtl">
      <div className="max-w-2xl w-full">

        {/* ================= الشاشة الرئيسية ================= */}
        {currentView === "home" && (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="text-6xl mb-4">📝</div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-amber-200 to-amber-500">
              Event Tourism Quiz
            </h1>
            <p className="text-xl text-slate-400">إدارة سياحة المناسبات — ملخص واختبار</p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-full flex items-center gap-2">
                📚 8 محاضرات
              </span>
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-full flex items-center gap-2">
                ❓ {quizQuestions.length} أسئلة تجريبية
              </span>
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-full flex items-center gap-2">
                🤖 تفسير ذكي للإجابات
              </span>
            </div>

            <div className="pt-8 flex flex-col gap-4 max-w-sm mx-auto">
              <button 
                onClick={startLecture}
                className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 py-4 rounded-xl text-lg font-bold transition-all shadow-lg"
              >
                📖 مراجعة المحاضرة المنظمة
              </button>
              <button 
                onClick={startQuiz}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-amber-500/20"
              >
                🚀 بدء الاختبار التجريبي
              </button>
            </div>
          </div>
        )}

        {/* ================= شاشة المذاكرة (الملخص) ================= */}
        {currentView === "lecture" && (
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
              <h2 className="text-2xl font-bold text-amber-400">{lectureContent.title}</h2>
              <button onClick={() => setCurrentView("home")} className="text-slate-400 hover:text-white">❌ إغلاق</button>
            </div>
            
            <div className="space-y-6">
              {lectureContent.summary.map((section, idx) => (
                <div key={idx} className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-teal-300 mb-3">{section.subtitle}</h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-300 leading-relaxed">
                    {section.points.map((point, i) => (
                      <li key={i} className="pl-2">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <button 
              onClick={startQuiz}
              className="mt-8 w-full bg-amber-500 hover:bg-amber-600 text-slate-900 py-4 rounded-xl text-lg font-bold transition-all"
            >
              جاهز؟ ابدأ الاختبار الآن 🎯
            </button>
          </div>
        )}

        {/* ================= شاشة الاختبار ================= */}
        {currentView === "quiz" && (
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <span className="text-amber-400 font-bold bg-amber-400/10 px-4 py-2 rounded-lg">
                السؤال {currentQuestion + 1} من {quizQuestions.length}
              </span>
              <span className="text-slate-400 font-bold">
                النقاط: ⭐ {score}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-8 leading-snug">
              {quizQuestions[currentQuestion].question}
            </h2>

            <div className="space-y-4">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                let buttonStyle = "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-700";
                
                // تلوين الإجابات بعد الاختيار
                if (showExplanation) {
                  if (index === quizQuestions[currentQuestion].correctAnswer) {
                    buttonStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-400"; // صح
                  } else if (index === selectedOption) {
                    buttonStyle = "bg-rose-500/20 border-rose-500 text-rose-400"; // خطأ
                  } else {
                    buttonStyle = "bg-slate-900 border-slate-800 text-slate-500 opacity-50"; // محايد
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-right p-4 rounded-xl border-2 font-medium transition-all ${buttonStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* التفسير الذكي (AI Explanation) */}
            {showExplanation && (
              <div className="mt-6 p-5 bg-indigo-500/10 border border-indigo-500/30 rounded-xl animate-fade-in">
                <p className="text-indigo-300 flex gap-2 items-start">
                  <span className="text-xl">🤖</span>
                  <span><strong>تفسير الإجابة:</strong> {quizQuestions[currentQuestion].explanation}</span>
                </p>
              </div>
            )}

            {showExplanation && (
              <button
                onClick={nextQuestion}
                className="mt-8 w-full bg-slate-200 hover:bg-white text-slate-900 py-4 rounded-xl text-lg font-bold transition-all"
              >
                {currentQuestion < quizQuestions.length - 1 ? "السؤال التالي ➡️" : "عرض النتيجة 🏆"}
              </button>
            )}
          </div>
        )}

        {/* ================= شاشة النتيجة ================= */}
        {currentView === "result" && (
          <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700 shadow-2xl text-center">
            <div className="text-6xl mb-6">🏆</div>
            <h2 className="text-3xl font-bold text-white mb-4">اكتمل الاختبار!</h2>
            <p className="text-xl text-slate-300 mb-8">
              لقد أجبت بشكل صحيح على <span className="text-amber-400 font-bold text-2xl">{score}</span> من أصل {quizQuestions.length} أسئلة.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={startQuiz}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-3 rounded-xl font-bold transition-all"
              >
                إعادة الاختبار 🔄
              </button>
              <button
                onClick={() => setCurrentView("home")}
                className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl font-bold transition-all"
              >
                العودة للرئيسية 🏠
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
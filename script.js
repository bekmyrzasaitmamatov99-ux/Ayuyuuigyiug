
let lang = "ky";
let current = 0;
let score = 0;
let answered = false;

const translations = {

ky: {
title: "🛡️ КООПСУЗДУК БОРБОРУ",
subtitle: "Өзүңдү жана жакындарыңды коргоону үйрөн!",
nav: ["Башкы бет", "Уурулар", "Мошенниктер", "Коргонуу", "Тест"],
hero: "Коопсуздук — биринчи орунда!",
heroText: "Коркунучтарды таанып, туура чечим кабыл алууну үйрөн.",
start: "Үйрөнүүнү баштоо",
thief: "🚨 1. Уурулук учурунда эмне кылуу керек?",
thiefItems: [
"Шектүү жагдайларга көңүл бур.",
"Буюмдарыңды кароосуз калтырба.",
"Эч кимди далилсиз айыптаба.",
"Коопсуз жерге барып милицияга кабарла.",
"Мүмкүн болсо күбөлөрдүн маалыматын сакта.",
"Шектүүнү өз алдынча кармоого аракет кылба."
],
scam: "📱 2. Мошенниктерден кантип сактануу керек?",
scamItems: [
"Банк картаңдын сырсөзүн эч кимге бербе.",
"SMS кодду эч кимге айтпа.",
"Шектүү шилтемелерди ачпа.",
"Белгисиз адамдарга акча которбо.",
"Өтө пайдалуу сунуштарды текшер.",
"Банкка расмий номер аркылуу кайрыл."
],
protect: "🔐 3. Өзүңдү кантип коргоо керек?",
protectItems: [
"Күчтүү сырсөз колдон.",
"Эки баскычтуу коргоону иштет.",
"Үйдүн эшигин бекит.",
"Жеке маалыматтарыңды жарыялаба.",
"Коркунуч болсо 102 же 112 номерине чал.",
"Жакындарыңа кабар бер."
],
test: "🧠 Билимиңди текшер!",
next: "Кийинки суроо",
score: "Упай",
correct: "✅ Туура жооп!",
wrong: "❌ Туура эмес!",
finish: "🎉 Тест аяктады!",
final: "Сенин жыйынтыгың:",
choose: "Алгач жоопту танда!",
message: "Коопсуздук сабактарына кош келиңиз!"
},

ru: {
title: "🛡️ ЦЕНТР БЕЗОПАСНОСТИ",
subtitle: "Научись защищать себя и своих близких!",
nav: ["Главная", "Кражи", "Мошенники", "Защита", "Тест"],
hero: "Безопасность — прежде всего!",
heroText: "Научись распознавать опасность и принимать правильные решения.",
start: "Начать обучение",
thief: "🚨 1. Что делать при краже?",
thiefItems: [
"Обращай внимание на подозрительные ситуации.",
"Не оставляй вещи без присмотра.",
"Не обвиняй никого без доказательств.",
"Перейди в безопасное место и сообщи в полицию.",
"По возможности сохрани информацию о свидетелях.",
"Не пытайся самостоятельно задержать подозреваемого."
],
scam: "📱 2. Как защититься от мошенников?",
scamItems: [
"Никому не сообщай пароль банковской карты.",
"Не сообщай никому SMS-коды.",
"Не открывай подозрительные ссылки.",
"Не переводи деньги незнакомцам.",
"Проверяй слишком выгодные предложения.",
"Связывайся с банком по официальному номеру."
],
protect: "🔐 3. Как защитить себя?",
protectItems: [
"Используй надёжный пароль.",
"Включи двухфакторную защиту.",
"Запирай входную дверь.",
"Не публикуй личные данные.",
"При опасности звони 102 или 112.",
"Сообщи близким о случившемся."
],
test: "🧠 Проверь свои знания!",
next: "Следующий вопрос",
score: "Баллы",
correct: "✅ Правильный ответ!",
wrong: "❌ Неправильно!",
finish: "🎉 Тест завершён!",
final: "Твой результат:",
choose: "Сначала выбери ответ!",
message: "Добро пожаловать на урок безопасности!"
},

en: {
title: "🛡️ SECURITY CENTER",
subtitle: "Learn to protect yourself and your loved ones!",
nav: ["Home", "Theft", "Scammers", "Protection", "Quiz"],
hero: "Safety comes first!",
heroText: "Learn to recognize danger and make the right decisions.",
start: "Start learning",
thief: "🚨 1. What should you do during a theft?",
thiefItems: [
"Pay attention to suspicious situations.",
"Do not leave your belongings unattended.",
"Do not accuse anyone without evidence.",
"Move to a safe place and contact the police.",
"Save witness information if possible.",
"Do not try to arrest a suspect yourself."
],
scam: "📱 2. How to protect yourself from scammers?",
scamItems: [
"Never share your bank card password.",
"Never share SMS verification codes.",
"Do not open suspicious links.",
"Do not send money to strangers.",
"Check offers that seem too good to be true.",
"Contact your bank through its official number."
],
protect: "🔐 3. How to protect yourself?",
protectItems: [
"Use a strong password.",
"Enable two-factor authentication.",
"Lock your front door.",
"Do not publish personal information.",
"In an emergency, call 102 or 112.",
"Inform your loved ones."
],
test: "🧠 Test your knowledge!",
next: "Next question",
score: "Score",
correct: "✅ Correct answer!",
wrong: "❌ Incorrect!",
finish: "🎉 Quiz completed!",
final: "Your result:",
choose: "Choose an answer first!",
message: "Welcome to the security lesson!"
}

};

const questions = {
ky: [
["Көчөдө уурулук болуп жатканын көрсөң эмне кыласың?",
["Өзүм кармайм", "Коопсуз жерге барып милицияга кабарлайм", "Урушам"], 1],
["Бейтааныш адам SMS код сураса эмне кыласың?",
["Кодду берем", "Дароо жөнөтөм", "Кодду бербейм"], 2],
["Шектүү шилтеме келсе эмне кыласың?",
["Ачып көрөм", "Ачпайм жана текшерем", "Досторума жөнөтөм"], 1],
["Банк картаңдын сырсөзүн кимге бересиң?",
["Эч кимге", "Бейтааныш адамга", "Интернеттеги адамга"], 0],
["Үйдөн чыкканда эмне кылуу керек?",
["Эшикти ачык калтыруу", "Эшикти бекитүү", "Ачкычты эшикке калтыруу"], 1]
],

ru: [
["Что делать, если увидел кражу на улице?",
["Попытаться задержать самому", "Перейти в безопасное место и сообщить полиции", "Начать драку"], 1],
["Незнакомец просит SMS-код. Что делать?",
["Сообщить код", "Отправить сразу", "Не сообщать код"], 2],
["Что делать с подозрительной ссылкой?",
["Открыть её", "Не открывать и проверить", "Отправить друзьям"], 1],
["Кому можно сообщать пароль банковской карты?",
["Никому", "Незнакомцу", "Пользователю интернета"], 0],
["Что нужно сделать, выходя из дома?",
["Оставить дверь открытой", "Запереть дверь", "Оставить ключ в двери"], 1]
],

en: [
["What should you do if you witness a theft?",
["Try to catch the person yourself", "Move to safety and contact the police", "Start a fight"], 1],
["A stranger asks for your SMS code. What should you do?",
["Share the code", "Send it immediately", "Never share the code"], 2],
["What should you do with a suspicious link?",
["Open it", "Do not open it and verify it", "Send it to friends"], 1],
["Who should know your bank card password?",
["Nobody", "A stranger", "An online user"], 0],
["What should you do when leaving home?",
["Leave the door open", "Lock the door", "Leave the key in the door"], 1]
]
};

function changeLanguage(language) {
    lang = language;
    document.documentElement.lang = language;
    current = 0;
    score = 0;
    updatePage();
}

function updatePage() {
    const t = translations[lang];

    document.getElementById("title").textContent = t.title;
    document.getElementById("subtitle").textContent = t.subtitle;

    ["navHome", "navThief", "navScam", "navProtect", "navTest"]
    .forEach((id, i) => {
        document.getElementById(id).textContent = t.nav[i];
    });

    document.getElementById("heroTitle").textContent = t.hero;
    document.getElementById("heroText").textContent = t.heroText;
    document.getElementById("startBtn").textContent = t.start;

    document.getElementById("thiefTitle").textContent = t.thief;
    document.getElementById("scamTitle").textContent = t.scam;
    document.getElementById("protectTitle").textContent = t.protect;

    document.getElementById("thiefContent").innerHTML =
        t.thiefItems.map(x => `<p>• ${x}</p>`).join("");

    document.getElementById("scamContent").innerHTML =
        t.scamItems.map(x => `<p>• ${x}</p>`).join("");

    document.getElementById("protectContent").innerHTML =
        t.protectItems.map(x => `<p>✅ ${x}</p>`).join("");

    document.getElementById("testTitle").textContent = t.test;
    document.getElementById("nextBtn").textContent = t.next;
    document.getElementById("footerText").textContent =
        "🛡️ " + t.title + " © 2026";

    document.getElementById("score").textContent =
        t.score + ": " + score;

    loadQuestion();
}

function showMessage() {
    alert(translations[lang].message);
    document.getElementById("thief").scrollIntoView({
        behavior: "smooth"
    });
}

function loadQuestion() {
    answered = false;

    const t = translations[lang];
    const q = questions[lang][current];

    document.getElementById("question").textContent = q[0];
    document.getElementById("result").textContent = "";

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q[1].forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answers.appendChild(btn);
    });
}

function checkAnswer(index) {
    if (answered) return;

    answered = true;

    const q = questions[lang][current];
    const t = translations[lang];

    if (index === q[2]) {
        score++;
        document.getElementById("result").textContent = t.correct;
        document.getElementById("result").style.color = "green";
    } else {
        document.getElementById("result").textContent = t.wrong;
        document.getElementById("result").style.color = "red";
    }

    document.getElementById("score").textContent =
        t.score + ": " + score;
}

function nextQuestion() {
    const t = translations[lang];

    if (!answered) {
        alert(t.choose);
        return;
    }

    current++;

    if (current >= questions[lang].length) {
        document.getElementById("question").textContent = t.finish;
        document.getElementById("answers").innerHTML = "";
        document.getElementById("result").textContent =
            t.final + " " + score + " / 5";
        document.getElementById("nextBtn").disabled = true;
        return;
    }

    loadQuestion();
}

updatePage();

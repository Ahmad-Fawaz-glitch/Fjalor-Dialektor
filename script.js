// BAZA E TË DHËNAVE TË PLOTË – 36 SHKRONJA (72 FJALË)
const fjaloriData = {
    "A": [
        { fjala: "Amla", kuptimi: "E ëmbël / E lagur shumë", fjalia: "Rruga ishte shumë <span class='highlight'>amla</span> pas shiut të rrëmbyeshëm." },
        { fjala: "Aqit", kuptimi: "E hodhi / E flaku", fjalia: "Ai e <span class='highlight'>aqiti</span> topin matanë gardhit të shtëpisë." }
    ],
    "B": [
        { fjala: "Bafte", kuptimi: "Fat / Fatmirësi", fjalia: "Paç <span class='highlight'>bafte</span> e mbarësi në çdo punë që nis!" },
        { fjala: "Baballëk", kuptimi: "Vjehërr / Plak i urtë", fjalia: "Erdhi <span class='highlight'>baballëku</span> dhe u urët në krye të oxhakut." }
    ],
    "C": [
        { fjala: "Cung", kuptimi: "Kërcu druri i mbetur", fjalia: "U ul mbi një <span class='highlight'>cung</span> për të pushuar pak." },
        { fjala: "Cica", kuptimi: "Pika shumë të vogla shiu", fjalia: "Jashtë po bien <span class='highlight'>cica</span> shiu, nuk ka nevojë për çadër." }
    ],
    "Ç": [
        { fjala: "Çartë", kuptimi: "I çmendur / I prishur", fjalia: "Mos u bëj i <span class='highlight'>çartë</span>, dëgjo çfarë të thonë më të vjetërit." },
        { fjala: "Çanak", kuptimi: "Enë balte e vjetër për ushqim", fjalia: "Gjyshja na shërbeu kos në një <span class='highlight'>çanak</span> tradicional." }
    ],
    "D": [
        { fjala: "Daba", kuptimi: "Rregullisht / Plotësisht mirë", fjalia: "Kjo punë nuk u krye <span class='highlight'>daba</span> siç e lamë në fillim." },
        { fjala: "Dert", kuptimi: "Brengë / Shqetësim i madh", fjalia: "Mos i qaj <span class='highlight'>dertin</span> atij se i rregullon vetë punët." }
    ],
    "Dh": [
        { fjala: "Dhanti", kuptimi: "Dhuratë e çmuar", fjalia: "Këtë orë të vjetër e kam <span class='highlight'>dhanti</span> nga gjyshi im." },
        { fjala: "Dhandërr", kuptimi: "Dhëndër", fjalia: "Erdhi <span class='highlight'>dhandrri</span> i ri dhe u bë gëzim i madh." }
    ],
    "E": [
        { fjala: "Edek", kuptimi: "Litar lidhës për kafshët", fjalia: "Lidhe kalin med një <span class='highlight'>edek</span> të fortë pas pemës." },
        { fjala: "Erzin", kuptimi: "Nder / Respekt personal", fjalia: "Njeriu duhet ta ruajë <span class='highlight'>erzin</span> dhe fytyrën kudo ku shkon." }
    ],
    "Ë": [
        { fjala: "Ëna", kuptimi: "Ana / Krahu", fjalia: "Kthehu nga kjo <span class='highlight'>ëna</span> e rrugës që të jesh më i sigurt." },
        { fjala: "Ësh", kuptimi: "Trajtë e shkurtuar e foljes 'është'", fjalia: "Ai <span class='highlight'>ësh</span> djalë i mbarë e punëtor i madh." }
    ],
    "F": [
        { fjala: "Furfure", kuptimi: "Erë e papritur dhe e fortë", fjalia: "U ngrit një <span class='highlight'>furfure</span> e madhe që ngriti pluhurin përpjetë." },
        { fjala: "Frik", kuptimi: "Frikë", fjalia: "Mos paç <span class='highlight'>frik</span> nga asgjë, ec përpara me guxim." }
    ],
    "G": [
        { fjala: "Gajde", kuptimi: "Merak / Shqetësim i vazhdueshëm", fjalia: "I mbeti <span class='highlight'>gajde</span> nëse i mbylli dyert e shtëpisë." },
        { fjala: "Gërdeli", kuptimi: "Kovë e madhe për nxjerrjen e ujit", fjalia: "Mbushi një <span class='highlight'>gërdeli</span> med ujë të ftohtë te pusi." }
    ],
    "Gj": [
        { fjala: "Gjym", kuptimi: "Enë metalike për ngrohjen e ujit", fjalia: "Vure <span class='highlight'>gjymin</span> mbi sobë që të bëjmë çaj." },
        { fjala: "Gjuhafsh", kuptimi: "Gjahtar", fjalia: "Doli <span class='highlight'>gjuhafshi</span> në pyll për të gjetur gjahun." }
    ],
    "H": [
        { fjala: "Hajmak", kuptimi: "Hajmali / Ndjellës fati", fjalia: "E mbante një <span class='highlight'>hajmak</span> të vogël në xhep për fat." },
        { fjala: "Haps", kuptimi: "Burg / Vend izolimi", fjalia: "Atë e futën in <span class='highlight'>haps</span> sepse shkeli rregullat e qytetit." }
    ],
    "I": [
        { fjala: "Idhnue", kuptimi: "I hidhëruar / I mërzitur", fjalia: "Pse je <span class='highlight'>idhnue</span> sot med ne, çfarë të ka ndodhur?" },
        { fjala: "It", kuptimi: "Ik / Largohu shpejt", fjalia: "<span class='highlight'>It</span> prej këtu se po vjen stuhia!" }
    ],
    "J": [
        { fjala: "Jaran", kuptimi: "Shok i ngushtë / Mik i dashur", fjalia: "O <span class='highlight'>jaran</span>, kemi kohë pa u parë e pa biseduar." },
        { fjala: "Jatagan", kuptimi: "Thikë e madhe e vjetër / Shpatë", fjalia: "Në muze pamë një <span class='highlight'>jatagan</span> të kohës së Skënderbeut." }
    ],
    "K": [
        { fjala: "Katranos", kuptimi: "Nxij / Bëj pis plotësisht", fjalia: "Mos e <span class='highlight'>katranos</span> këmishën e re med bojë." },
        { fjala: "Kçre", kuptimi: "Shiko / Vështro me vëmendje", fjalia: "<span class='highlight'>Kçre</span> mirë rrugën kur kalon matanë." }
    ],
    "L": [
        { fjala: "Llafe", kuptimi: "Biseda të gjata / Fjalë pa fund", fjalia: "I lanë punët mënjanë dhe ranë në <span class='highlight'>llafe</span> med njëri-tjetrin." },
        { fjala: "Lolo", kuptimi: "I marrë / Njeri që bën sjellje pa mend", fjalia: "Mos u bëj si <span class='highlight'>lolo</span> para njerëzve të panjohur." }
    ],
    "Ll": [
        { fjala: "Llapë", kuptimi: "Gjuhë e gjatë / Njeri që flet shumë", fjalia: "Mbylle atë <span class='highlight'>llapë</span> dhe dëgjo çfarë po të thonë." },
        { fjala: "Llogor", kuptimi: "Gropë e thellë / Kanal në tokë", fjalia: "Hapën një <span class='highlight'>llogor</span> të madh për të kaluar tubacionet." }
    ],
    "M": [
        { fjala: "Marak", kuptimi: "Shqetësim i madh / Dashuri e fortë", fjalia: "Kam shumë <span class='highlight'>marak</span> për ty bur udhëton natën." },
        { fjala: "Meps", kuptimi: "Tekë / Dëshirë e menjëhershme", fjalia: "I erdhi një <span class='highlight'>meps</span> i çuditshëm për të ngrënë fruta në mesnatë." }
    ],
    "N": [
        { fjala: "Nali", kuptimi: "Opingë druri tradicionale", fjalia: "Në shtëpizën e vjetër ruheshin ende një palë <span class='highlight'>nali</span>." },
        { fjala: "Ndreç", kuptimi: "Rregullo / Ndreq diçka të prishur", fjalia: "Eja të <span class='highlight'>ndreçim</span> gardhin e prishur të kopshtit." }
    ],
    "Nj": [
        { fjala: "Njifit", kuptimi: "Kokëfortë / Njeri i veçantë", fjalia: "Eshtë një tip <span class='highlight'>njifit</span>, nuk ia ndryshon dot mendjen lehtë." },
        { fjala: "Njatjeta", kuptimi: "Përshëndetje / Tungjatjeta", fjalia: "<span class='highlight'>Njatjeta</span> mik, si jeni med shëndet?" }
    ],
    "O": [
        { fjala: "Oda", kuptimi: "Dhomë e madhe mikpritëse", fjalia: "I pritëm miqtë në <span class='highlight'>odën</span> e burrave sipas zakonit." },
        { fjala: "Olla", kuptimi: "Enë balte për mbajtjen e ujit", fjalia: "Mbushi <span class='highlight'>ollën</span> med ujë të freskët te burimi i fshatit." }
    ],
    "P": [
        { fjala: "Pishmon", kuptimi: "I penduar për një veprim", fjalia: "U bë <span class='highlight'>pishmon</span> që nuk e dëgjoi këshillën e nënës." },
        { fjala: "Përçat", kuptimi: "Flet pa lidhje / Flet përçart", fjalia: "Nga temperatura e lartë, ai po <span class='highlight'>përçatte</span> gjithë natën." }
    ],
    "Q": [
        { fjala: "Qibar", kuptimi: "Delikat / Zgjedhës i madh në ushqim", fjalia: "Eshtë djalë <span class='highlight'>qibar</span>, nuk i pëlqejnë të gjitha gjellët." },
        { fjala: "Qafill", kuptimi: "Pa faj / Gabimisht", fjalia: "E morën në qafë <span class='highlight'>qafill</span> pa pasur asnjë faj në atë ngjarje." }
    ],
    "R": [
        { fjala: "Rreki", kuptimi: "Dëshirë ose merak i madh", fjalia: "I ka mbetur <span class='highlight'>rreki</span> të shkojë një herë në atë vend." },
        { fjala: "Rrosh", kuptimi: "Dash med lesh të bardhë e të gjatë", fjalia: "Bariu po udhëhiqte tufën ku dallohej një <span class='highlight'>rrosh</span> i madh." }
    ],
    "Rr": [
        { fjala: "Rrnos", kuptimi: "Jeton / Mbijeton në kushte të vështira", fjalia: "Ai ka <span class='highlight'>rrnosur</span> med nder e punë të ndershme gjithë jetën." },
        { fjala: "Rrëza", kuptimi: "Rrëzë malit ose kodrës", fjalia: "Shtëpia jonë ndodhet pikërisht te <span class='highlight'>rrëza</span> e kodrës së gjelbëruar." }
    ],
    "S": [
        { fjala: "Sahat", kuptimi: "Orë / Matës i kohës", fjalia: "Shiko pak <span class='highlight'>sahatin</span>, sa u bë koha?" },
        { fjala: "Sakaq", kuptimi: "Menjëherë / Atë çast", fjalia: "Sapo doli dielli, <span class='highlight'>sakaq</span> filluan të këndonin zogjtë." }
    ],
    "Sh": [
        { fjala: "Shulla", kuptimi: "Vend i ngrohtë ku bie dielli", fjalia: "Macet pëlqejnë të rrinë në <span class='highlight'>shulla</span> gjatë dimrit." },
        { fjala: "Shatorr", kuptimi: "Çadër e madhe kampingu ose ushtarake", fjalia: "Ngritëm një <span class='highlight'>shatorr</span> buzë lumit për të kaluar natën." }
    ],
    "T": [
        { fjala: "Tana", kuptimi: "Të gjitha", fjalia: "I mori të <span class='highlight'>tana</span> gjërat med vete dhe u largua." },
        { fjala: "Taze", kuptimi: "E freskët / Sapo e bërë", fjalia: "Kjo bukë është <span class='highlight'>taze</span>, sa ka dalë nga furra." }
    ],
    "Th": [
        { fjala: "Thandërr", kuptimi: "Vegël dore bujqësore për gërmim", fjalia: "Punoi tokën med <span class='highlight'>thandërr</span> për të mbjellë perimet." },
        { fjala: "Thana", kuptimi: "Fruta të egra pylli", fjalia: "Mblodhëm një shportë med <span class='highlight'>thana</span> të tharta në pyll." }
    ],
    "U": [
        { fjala: "Uha", kuptimi: "Borxh / Diçka e dhënë për kthim", fjalia: "Më dha një vegël med <span class='highlight'>uha</span> për pak ditë." },
        { fjala: "Urrti", kuptimi: "Mençuri / Urtësi e madhe", fjalia: "Fjalët e tij ishin plot med <span class='highlight'>urrti</span> të lashtë popullore." }
    ],
    "V": [
        { fjala: "Vakt", kuptimi: "Kohë / Periudhë e caktuar", fjalia: "Në atë <span class='highlight'>vakt</span>, jetesa vanished shumë më ndryshe nga sot." },
        { fjala: "Vaki", kuptimi: "Ngjarje e papritur ose e çuditshme", fjalia: "Nëse ndodh ndonjë <span class='highlight'>vaki</span>, më njofto menjëherë në telefon." }
    ],
    "X": [
        { fjala: "Xanxar", kuptimi: "Njeri i prapë / Shirxhiri", fjalia: "Eshtë një fëmijë <span class='highlight'>xanxar</span>, nuk rri një minutë i qetë." },
        { fjala: "Xanë", kuptimi: "Nxënë / Mësuar diçka", fjalia: "E ka <span class='highlight'>xanë</span> përmendësh të gjithë poezinë e projektit." }
    ],
    "Xh": [
        { fjala: "Xhan", kuptimi: "Shpirt / Njeri shumë i shtrenjtë", fjalia: "Të kam shumë <span class='highlight'>xhan</span>, o nipi im i dashur." },
        { fjala: "Xhade", kuptimi: "Rrugë e madhe e shtruar / Autostradë", fjalia: "Makina ecte med shpejtësi përgjatë <span class='highlight'>xhadisë</span> së re." }
    ],
    "Y": [
        { fjala: "Ynek", kuptimi: "Ndihmë / Përpjekje e madhe fatshme", fjalia: "Bëra <span class='highlight'>ynek</span> të madh bur nuk e arrita dot trenin." },
        { fjala: "Ymer", kuptimi: "Jetë e gjatë dhe e shëndetshme", fjalia: "Paç <span class='highlight'>ymer</span> e shëndet, o bir!" }
    ],
    "Z": [
        { fjala: "Zaman", kuptimi: "Kohë e shkuar e vjetër", fjalia: "Kjo traditë ka mbetur që në <span class='highlight'>zamanin</span> e lashtë." },
        { fjala: "Zullum", kuptimi: "Dëm / Mëkat / Gabim i qëllimtë", fjalia: "Mos i bëj <span class='highlight'>zullum</span> tjetrit se kthehet mbrapsht." }
    ],
    "Zh": [
        { fjala: "Zhgaba", kuptimi: "Shpend shumë i madh / Shqiponjë", fjalia: "Një <span class='highlight'>zhgabë</span> e madhe fluturonte mbi majat e maleve." },
        { fjala: "Zhibël", kuptimi: "Pluhur i vogël ose mbeturinë në sy", fjalia: "Më hyri një <span class='highlight'>zhibël</span> në sy dhe po më loton pa pushim." }
    ]
};

// 1. TYPEWRITER EFFECT
const typewriterText = "Hulumtim filologjik mbi trashëgiminë gjuhësore dhe të folmet e Tiranës, Elbasanit, Durrësit dhe Kavajës.";
let i = 0;
function typeWriter() {
    if (i < typewriterText.length) {
        document.getElementById("typewriter-text").innerHTML += typewriterText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// 2. ACCORDION GENERATOR
function buildDictionary() {
    const container = document.getElementById("dictionary-accordion");
    if(!container) return;
    container.innerHTML = "";
    
    for (let shkronja in fjaloriData) {
        const item = document.createElement("div");
        item.className = "accordion-item";
        
        let wordsHtml = "";
        fjaloriData[shkronja].forEach(w => {
            wordsHtml += `
                <div class="word-entry">
                    <div class="dialect-word">${w.fjala}</div>
                    <div class="word-details">
                        <p><strong>Kuptimi:</strong> ${w.kuptimi}</p>
                        <p><strong>Shembull:</strong> <em>"${w.fjalia}"</em></p>
                    </div>
                </div>
            `;
        });

        item.innerHTML = `
            <button class="accordion-header" onclick="toggleAccordion(this)">
                Shkronja ${shkronja} <i class="fas fa-chevron-down"></i>
            </button>
            <div class="accordion-content">
                ${wordsHtml}
            </div>
        `;
        container.appendChild(item);
    }
}

function toggleAccordion(element) {
    element.classList.toggle("active");
    const content = element.nextElementSibling;
    const icon = element.querySelector("i");
    
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        content.style.paddingTop = "0";
        content.style.paddingBottom = "0";
        icon.className = "fas fa-chevron-down";
    } else {
        content.style.maxHeight = content.scrollHeight + 40 + "px";
        content.style.paddingTop = "15px";
        content.style.paddingBottom = "15px";
        icon.className = "fas fa-chevron-up";
    }
}

// SEARCH
document.getElementById("search-input").addEventListener("input", function(e) {
    const query = e.target.value.toLowerCase();
    const items = document.querySelectorAll(".accordion-item");
    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(query) ? "block" : "none";
    });
});

// WORD OF THE DAY
function generateWordOfDay() {
    const keys = Object.keys(fjaloriData);
    const randomLetter = keys[Math.floor(Math.random() * keys.length)];
    const randomWord = fjaloriData[randomLetter][Math.floor(Math.random() * 2)];
    document.getElementById("word-of-day-content").innerHTML = `
        <h5 style="font-size:1.4rem; color:var(--primary-red); margin-bottom:5px;">${randomWord.fjala}</h5>
        <p><strong>Kuptimi:</strong> ${randomWord.kuptimi}</p>
        <p><strong>Shembull në fjali:</strong> <em>"${randomWord.fjalia}"</em></p>
    `;
}

// GAMES LOGIC (SHFAQIN PËRGJIGJEN E SAKTË ME JESHIL NËSE GABOHET)
let game1Answered = false;
function checkGame1(btn, isCorrect) {
    if (game1Answered) return;
    game1Answered = true;
    
    const buttons = document.querySelectorAll("#g1-container .game-opt");
    buttons.forEach(b => {
        b.disabled = true;
        // Ndez automatikisht butonin e saktë me jeshil
        if (b.getAttribute('onclick') && b.getAttribute('onclick').includes('true')) {
            b.style.background = "#2a9d8f";
            b.style.color = "white";
        }
    });

    const res = document.getElementById("g1-result");
    if(isCorrect) {
        res.innerHTML = "<span style='color:#2a9d8f;'><i class='fas fa-check-circle'></i> Saktë! Përgjigjja e saktë u regjistrua.</span>";
    } else {
        res.innerHTML = "<span style='color:var(--primary-red);'><i class='fas fa-times-circle'></i> Gabim! Përgjigjja e saktë ishte: <strong>I nxirë / Bërë pis</strong>.</span>";
        btn.style.background = "var(--primary-red)";
        btn.style.color = "white";
    }
}

let game2Answered = false;
function checkGame2(btn, isCorrect) {
    if (game2Answered) return;
    game2Answered = true;

    const buttons = document.querySelectorAll("#g2-container .game-opt");
    buttons.forEach(b => {
        b.disabled = true;
        // Ndez automatikisht butonin e saktë me jeshil
        if (b.getAttribute('onclick') && b.getAttribute('onclick').includes('true')) {
            b.style.background = "#2a9d8f";
            b.style.color = "white";
        }
    });

    const res = document.getElementById("g2-result");
    if(isCorrect) {
        res.innerHTML = "<span style='color:#2a9d8f;'><i class='fas fa-check-circle'></i> Saktë! Fjala e saktë ishte 'gatonte'.</span>";
    } else {
        res.innerHTML = "<span style='color:var(--primary-red);'><i class='fas fa-times-circle'></i> Gabim! Përgjigjja e saktë ishte: <strong>gatonte</strong>.</span>";
        btn.style.background = "var(--primary-red)";
        btn.style.color = "white";
    }
}

// GAME 3: MEMORY GAME
let memoryDeck = [
    { type: 'word', value: 'Amla' }, { type: 'mean', value: 'E ëmbël / E lagur' },
    { type: 'word', value: 'Aqit' }, { type: 'mean', value: 'E hodhi / E flaku' },
    { type: 'word', value: 'Dert' }, { type: 'mean', value: 'Brengë / Merak' },
    { type: 'word', value: 'Sahat' }, { type: 'mean', value: 'Orë / Matës kohe' }
];
let chosenCards = [];

function initMemoryGame() {
    const board = document.getElementById("memory-game-board");
    if(!board) return;
    board.innerHTML = "";
    chosenCards = [];
    memoryDeck.sort(() => 0.5 - Math.random());
    memoryDeck.forEach((card, idx) => {
        const cardEl = document.createElement("div");
        cardEl.className = "memory-card";
        cardEl.dataset.id = idx;
        cardEl.innerText = card.value;
        cardEl.addEventListener("click", flipCard);
        board.appendChild(cardEl);
    });
}

function flipCard() {
    if (chosenCards.length < 2 && !this.classList.contains("flipped") && !this.classList.contains("matched")) {
        this.classList.add("flipped");
        chosenCards.push(this);
        if (chosenCards.length === 2) setTimeout(checkMemoryMatch, 800);
    }
}

function checkMemoryMatch() {
    const c1 = memoryDeck[chosenCards[0].dataset.id].value;
    const c2 = memoryDeck[chosenCards[1].dataset.id].value;
    
    let isMatch = (c1 === 'Amla' && c2 === 'E ëmbël / E lagur') || (c2 === 'Amla' && c1 === 'E ëmbël / E lagur') ||
                  (c1 === 'Aqit' && c2 === 'E hodhi / E flaku') || (c2 === 'Aqit' && c1 === 'E hodhi / E flaku') ||
                  (c1 === 'Dert' && c2 === 'Brengë / Merak') || (c2 === 'Dert' && c1 === 'Brengë / Merak') ||
                  (c1 === 'Sahat' && c2 === 'Orë / Matës kohe') || (c2 === 'Sahat' && c1 === 'Orë / Matës kohe');

    if (isMatch) {
        chosenCards[0].classList.add("matched");
        chosenCards[1].classList.add("matched");
    } else {
        chosenCards[0].classList.remove("flipped");
        chosenCards[1].classList.remove("flipped");
    }
    chosenCards = [];
}

// GAME 4: WHEEL CONFIG (LEJON RROTULLIM ME JESHIL TË PËRGJIGJES SË SAKTË)
const wheelPool = [
    { q: "Çfarë kuptimi ka fjala 'Xanxar'?", a: ["I qetë dhe i matur", "Kokëfortë / I prapë", "I dashuruar"], c: 1 },
    { q: "Çfarë tregon ekzaktësisht fjala 'Xhade'?", a: ["Rrugë e madhe e shtruar", "Oborr shtëpie", "Shteg pylli"], c: 0 },
    { q: "Si shqiptohet fjala 'Dhëndër' në të folmet e Shqipërisë së Mesme?", a: ["Dhandërr", "Vëlla", "Dandall"], c: 0 },
    { q: "Çfarë kuptimi ka fjala 'Furfure'?", a: ["Zog i vogël pylli", "Erë e fortë dhe e papritur", "Pije freskuese"], c: 1 }
];

let answeredWheelIndices = [];
let wheelCurrentQuestion = null;
let isWheelSpinning = false;

function spinWheel() {
    if (isWheelSpinning) return;
    
    const availableIndices = wheelPool.map((_, idx) => idx).filter(idx => !answeredWheelIndices.includes(idx));
    
    if (availableIndices.length === 0) {
        document.getElementById("wheel-result").innerHTML = "<span style='color:var(--primary-red);'><i class='fas fa-info-circle'></i> I keni konsumuar të gjitha pyetjet e rrotës!</span>";
        document.getElementById("spin-btn").disabled = true;
        document.getElementById("spin-btn").innerText = "U plotësuan!";
        return;
    }

    isWheelSpinning = true;
    const spinBtn = document.getElementById("spin-btn");
    spinBtn.disabled = true;

    const wheel = document.getElementById("wheel");
    const randDeg = Math.floor(Math.random() * 360) + 1440; 
    wheel.style.transform = `rotate(${randDeg}deg)`;
    
    setTimeout(() => {
        const randomIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        wheelCurrentQuestion = wheelPool[randomIdx];
        wheelCurrentQuestion.indexInPool = randomIdx;

        const qArea = document.getElementById("wheel-question-area");
        const qTitle = document.getElementById("wheel-question-title");
        const optsContainer = document.getElementById("wheel-options-container");
        
        qTitle.innerText = wheelCurrentQuestion.q;
        optsContainer.innerHTML = "";
        
        wheelCurrentQuestion.a.forEach((alt, idx) => {
            const btn = document.createElement("button");
            btn.className = "game-opt";
            btn.innerText = alt;
            btn.onclick = function() { checkWheelAnswer(this, idx, wheelCurrentQuestion.c); };
            optsContainer.appendChild(btn);
        });
        
        qArea.style.display = "block";
        document.getElementById("wheel-result").innerHTML = "";
    }, 3000);
}

function checkWheelAnswer(selectedBtn, selectedIdx, correctIdx) {
    const opts = document.querySelectorAll("#wheel-options-container .game-opt");
    opts.forEach(o => o.disabled = true);

    // Kjo e bën butonin e saktë GJITHMONË jeshil kur përfundon pyetja
    opts[correctIdx].style.background = "#2a9d8f";
    opts[correctIdx].style.color = "white";

    const res = document.getElementById("wheel-result");
    const correctAnswerText = wheelCurrentQuestion.a[correctIdx];

    if(selectedIdx === correctIdx) {
        res.innerHTML = "<span style='color:#2a9d8f;'><i class='fas fa-check-circle'></i> Saktë! Fiton pikët e rrotës!</span>";
    } else {
        res.innerHTML = `<span style='color:var(--primary-red);'><i class='fas fa-times-circle'></i> Gabim! Përgjigjja e saktë ndriçohet me të gjelbër.</span>`;
        selectedBtn.style.background = "var(--primary-red)";
        selectedBtn.style.color = "white";
    }

    answeredWheelIndices.push(wheelCurrentQuestion.indexInPool);
    isWheelSpinning = false;
    const spinBtn = document.getElementById("spin-btn");
    
    if (answeredWheelIndices.length < wheelPool.length) {
        spinBtn.disabled = false;
        spinBtn.innerText = "Rrotullo Prapë";
    } else {
        spinBtn.innerText = "U kryen të gjitha!";
        spinBtn.disabled = true;
    }
}

// 6 QUESTIONS FINAL ACADEMIC QUIZ (BUTONI SAKTË JESHIL EDHE TE GABIMET)
const quizQuestions = [
    { q: "Çfarë është dialekti në kuptimin filologjik?", a: ["Variant gjeografik dhe territorial i një gjuhe", "Gjuhë e huaj e pashkruar", "Mënyrë zyrtare e të shkruarit të dokumenteve"], c: 0 },
    { q: "Cili lum shërben si kufi natyror ndërmjet gegërishtes dhe toskërishtes?", a: ["Lumi Vjosa", "Lumi Drin", "Lumi Shkumbin"], c: 2 },
    { q: "Çfarë studion shkenca e dialektologjisë?", a: ["Rregullat e pikësimit të gjuhës", "Variacionet gjuhësore popullore sipas zonave", "Prejardhjen e fjalëve nga greqishtja e vjetër"], c: 1 },
    { q: "Në cilin vit u mbajt Kongresi i Drejtshkrimit për njësimin e gjuhës standarde?", a: ["Vitin 1912", "Vitin 1972", "Vitin 2005"], c: 1 },
    { q: "Cila veçori fonetike është karakteristike për të folmet e Shqipërisë së Mesme?", a: ["Rënia e plotë e bashkëtingëlloreve nistore", "Shkurtimi i fjalëve dhe ndryshime të zanoreve si 'ë'-ja në 'a'", "Rotacizmi i plotë"], c: 1 },
    { q: "Si klasifikohen të folmet e Tiranës dhe Elbasanit në dialektologji?", a: ["Të folme kalimtare ose pjesë e gegërishtes jugore", "Të folme të pastra toske", "Dialekte të izoluara veriore"], c: 0 }
];

let currentQuizIndex = 0;
let quizPoints = 0;

function buildQuiz() {
    const container = document.getElementById("quiz-container");
    if(!container) return;

    if(currentQuizIndex < quizQuestions.length) {
        const curr = quizQuestions[currentQuizIndex];
        let optsHtml = "";
        curr.a.forEach((opt, idx) => {
            optsHtml += `<button class="game-opt w-100 mt-2 text-left" onclick="handleQuizAnswer(this, ${idx}, ${curr.c})">${opt}</button>`;
        });
        container.innerHTML = `
            <h3>Pyetja ${currentQuizIndex + 1} nga ${quizQuestions.length}</h3>
            <p class="font-weight-bold mt-2" style="font-size: 1.1rem; font-weight:600;">${curr.q}</p>
            <div class="d-flex flex-column mt-3" id="quiz-opts-box">${optsHtml}</div>
            <div id="quiz-feedback" class="mt-3 font-weight-bold"></div>
            <div id="quiz-next-area" class="mt-3" style="display: none;">
                <button class="cta-btn" onclick="nextQuizQuestion()">Vazhdo te pyetja tjetër <i class="fas fa-arrow-right"></i></button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="text-center">
                <h3><i class="fas fa-trophy text-gold"></i> Kuizi Përfundoi!</h3>
                <p class="mt-2">Rezultati juaj përfundimtar: <strong>${quizPoints} nga ${quizQuestions.length} pikë të sakta</strong>.</p>
                ${quizPoints >= 5 ? `
                    <div class="certificate-mini glass mt-4" style="border: 3px double var(--primary-red); padding:20px;">
                        <h4 style="color:var(--primary-red); letter-spacing:2px; margin-bottom:10px;">DIPLOMË E INTEGRUAR MBI DIALEKTOLOGJINË</h4>
                        <p>Njihet që nxënësi ka mbrojtur me sukses maksimal njohuritë shkencore mbi Fjalorin Dialektologjik të Shqipërisë së Mesme.</p>
                        <p style="font-size:1.3rem; margin-top:10px;"><strong>Nota e Sugjeruar: 10 (Shkëlqyeshëm)</strong></p>
                    </div>
                ` : `
                    <p class="mt-2" style="color:var(--primary-red);">Nuk arritët pikët maksimale për certifikatë.</p>
                    <button class="cta-btn mt-3" onclick="resetQuiz()">Rifillo Testin</button>
                `}
            </div>
        `;
    }
}

function handleQuizAnswer(selectedBtn, selectedIdx, correctIdx) {
    const allBtns = document.querySelectorAll("#quiz-opts-box .game-opt");
    allBtns.forEach(b => b.disabled = true);

    // Kjo e bën automatikisht jeshil butonin e saktë, pa marrë parasysh çfarë klikoi përdoruesi
    allBtns[correctIdx].style.background = "#2a9d8f";
    allBtns[correctIdx].style.color = "white";

    const feedback = document.getElementById("quiz-feedback");

    if(selectedIdx === correctIdx) {
        quizPoints++;
        feedback.innerHTML = "<span style='color:#2a9d8f;'><i class='fas fa-check-circle'></i> Saktë! E dhëna është shkencërisht korrekte.</span>";
    } else {
        selectedBtn.style.background = "var(--primary-red)";
        selectedBtn.style.color = "white";
        feedback.innerHTML = `<span style='color:var(--primary-red);'><i class='fas fa-times-circle'></i> Gabim! Përgjigjja e saktë u ndriçua me të gjelbër.</span>`;
    }

    document.getElementById("quiz-next-area").style.display = "block";
}

function nextQuizQuestion() {
    currentQuizIndex++;
    buildQuiz();
}

function resetQuiz() {
    currentQuizIndex = 0;
    quizPoints = 0;
    buildQuiz();
}

// MAP INTERACTION
const mapData = {
    "Tirana": "Karakteristikat e të folmes: Përfshin fjalë si <strong>Amla</strong> (e ëmbël), <strong>Gjym</strong> (enë uji). Vërehet një shkurtim i trajtave të foljeve gjatë komunikimit të përditshëm.",
    "Durrësi": "Karakteristikat e të folmes: Përfshin fjalë si <strong>Llogor</strong> (kanal), <strong>Taze</strong> (e freskët). Ka një ndikim të ndërsjellë nga të folmet bregdetare dhe shkëmbimet tregtare.",
    "Elbasani": "Karakteristikat e të folmes: Përfshin fjalë si <strong>Urrti</strong> (urtësi), <strong>Dhanti</strong> (dhuratë). Ruhen trajta të vjetra leksikore që qëndrojnë pranë kufirit kalimtar dialektizor.",
    "Kavaja": "Karakteristikat e të folmes: Përfshin fjalë si <strong>Bafte</strong> (fat), <strong>Katranos</strong> (bërë pis). Dallohet për ngjyrime idomatike të pasura dhe ruajtje të ekuilibruar zanor."
};
function showMapWords(city) {
    document.getElementById("map-info-display").innerHTML = `<h3>${city}</h3><p class='mt-2'>${mapData[city]}</p>`;
}

// THEMES & INTEGRATION
document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});

const audio = document.getElementById("bg-music");
document.getElementById("audio-toggle").addEventListener("click", function() {
    if(audio.paused) {
        audio.play().catch(e => console.log("Audio requires interaction"));
        this.innerHTML = "<i class='fas fa-volume-up'></i> Muzikë ON";
    } else {
        audio.pause();
        this.innerHTML = "<i class='fas fa-volume-mute'></i> Muzikë OFF";
    }
});

window.onload = () => {
    typeWriter();
    buildDictionary();
    generateWordOfDay();
    initMemoryGame();
    buildQuiz();
};
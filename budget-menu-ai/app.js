// ==========================================================================
// APP STATE & CONSTANTS
// ==========================================================================

// レシピデータベース (栄養素: P=タンパク質, F=脂質, C=炭水化物, V=ビタミン・食物繊維, COS=コスパ度)
const RECIPES = [
    {
        id: "chicken_breasts_steamed",
        name: "しっとりよだれ鶏（鶏むね肉）",
        time: 15,
        cost: 220,
        calories: 380,
        nutrients: { p: 90, f: 20, c: 10, v: 25, cos: 95 },
        ingredients: [
            { name: "鶏むね肉", amount: "200g", price: 160 },
            { name: "もやし", amount: "1/2袋", price: 15 },
            { name: "ネギ・醤油・ラー油等", amount: "適量", price: 45 }
        ],
        steps: [
            "鶏むね肉の皮を取り、フォークで穴を開け、酒と塩を揉み込む。",
            "耐熱皿に入れ、ふんわりラップをしてレンジ(600W)で3分半加熱し、そのまま蒸らす。",
            "もやしをサッと茹でて皿に敷く。",
            "スライスした鶏肉をのせ、醤油・酢・砂糖・ラー油・刻みネギを混ぜたタレをかける。"
        ],
        tags: ["鶏むね肉", "もやし"],
        allergens: []
    },
    {
        id: "moyashi_champu",
        name: "爆速！もやしと豆腐のチャンプルー",
        time: 10,
        cost: 150,
        calories: 290,
        nutrients: { p: 40, f: 50, c: 20, v: 45, cos: 100 },
        ingredients: [
            { name: "もやし", amount: "1袋", price: 30 },
            { name: "木綿豆腐", amount: "1/2丁", price: 40 },
            { name: "卵", amount: "1個", price: 25 },
            { name: "豚バラ肉 (少し)", amount: "30g", price: 55 }
        ],
        steps: [
            "豆腐をキッチンペーパーで包み、レンジで1分加熱して水切りする。",
            "フライパンに油を熱し、豚肉、ちぎった豆腐を炒め、焼き色をつける。",
            "もやしを加えて強火でシャキッと炒める。",
            "めんつゆで味付けし、溶き卵を回し入れて素早く絡める。"
        ],
        tags: ["もやし", "豆腐", "卵", "豚肉"],
        allergens: ["卵", "豚肉"]
    },
    {
        id: "egg_gohan_ultimate",
        name: "栄養強化！無限ねぎたま納豆ご飯",
        time: 5,
        cost: 120,
        calories: 450,
        nutrients: { p: 50, f: 30, c: 75, v: 30, cos: 98 },
        ingredients: [
            { name: "ごはん", amount: "1杯", price: 50 },
            { name: "卵", amount: "1個", price: 25 },
            { name: "納豆", amount: "1パック", price: 30 },
            { name: "刻み青ネギ", amount: "適量", price: 15 }
        ],
        steps: [
            "温かいご飯を器に盛る。",
            "納豆に付属のタレと刻みネギを加え、よく混ぜる。",
            "ご飯の上に納豆と生卵をのせ、醤油を数滴たらして豪快に混ぜて食べる。"
        ],
        tags: ["卵", "納豆", "ごはん"],
        allergens: ["卵"]
    },
    {
        id: "pork_ginger",
        name: "ご飯が進む！王道の豚の生姜焼き",
        time: 15,
        cost: 380,
        calories: 520,
        nutrients: { p: 75, f: 65, c: 15, v: 20, cos: 70 },
        ingredients: [
            { name: "豚ロース薄切り", amount: "120g", price: 240 },
            { name: "玉ねぎ", amount: "1/4個", price: 25 },
            { name: "キャベツ (千切り)", amount: "少々", price: 30 },
            { name: "生姜・醤油・みりん", amount: "適量", price: 85 }
        ],
        steps: [
            "豚肉に小麦粉を薄くまぶす。玉ねぎはスライスする。",
            "フライパンに油を熱し、豚肉と玉ねぎを炒める。",
            "肉に火が通ったら、すりおろし生姜・醤油・酒・みりん・砂糖を合わせたタレを加える。",
            "強火でタレを絡め、千切りキャベツを添えた皿に盛る。"
        ],
        tags: ["豚肉", "玉ねぎ", "キャベツ"],
        allergens: ["小麦", "豚肉"]
    },
    {
        id: "salmon_chanchan",
        name: "野菜たっぷり鮭のちゃんちゃん焼き",
        time: 20,
        cost: 420,
        calories: 340,
        nutrients: { p: 80, f: 35, c: 25, v: 85, cos: 65 },
        ingredients: [
            { name: "秋鮭切り身", amount: "1切れ", price: 280 },
            { name: "キャベツ", amount: "2枚", price: 30 },
            { name: "にんじん", amount: "1/4本", price: 20 },
            { name: "しめじ", amount: "1/3パック", price: 30 },
            { name: "味噌・バター", amount: "適量", price: 60 }
        ],
        steps: [
            "キャベツはざく切り、にんじんは薄切り、しめじはほぐす。",
            "アルミホイルを広げ、野菜をしき、その上に鮭をのせる。",
            "味噌・酒・砂糖・みりんを混ぜた合わせ調味料を鮭の上からかけ、バターをひとかけのせる。",
            "アルミホイルを包み、フライパンに入れて蓋をし、弱中火で15分ほど蒸し焼きにする。"
        ],
        tags: ["鮭", "キャベツ", "にんじん"],
        allergens: ["牛乳"]
    },
    {
        id: "milk_curry_soup",
        name: "残り野菜のまろやかマイルドカレーうどん",
        time: 15,
        cost: 280,
        calories: 490,
        nutrients: { p: 45, f: 35, c: 80, v: 50, cos: 80 },
        ingredients: [
            { name: "冷凍うどん", amount: "1玉", price: 60 },
            { name: "牛乳", amount: "150ml", price: 40 },
            { name: "カレールー", amount: "1片", price: 30 },
            { name: "玉ねぎ・にんじん等", amount: "余り物", price: 50 },
            { name: "豚バラ肉 (少し)", amount: "50g", price: 100 }
        ],
        steps: [
            "鍋に少量の油をひき、豚肉と一口大に切った余り野菜を炒める。",
            "水150mlを加えて野菜が柔らかくなるまで煮る。",
            "カレールーを溶かし、うどんを入れて煮立たせる。",
            "最後に牛乳を加え、沸騰させないように弱火で温めて完成。"
        ],
        tags: ["牛乳", "うどん", "玉ねぎ", "にんじん", "豚肉"],
        allergens: ["牛乳", "小麦", "豚肉"]
    },
    {
        id: "tofu_cheese_bake",
        name: "とろーり豆腐のチーズマヨネーズ焼き",
        time: 8,
        cost: 160,
        calories: 310,
        nutrients: { p: 55, f: 75, c: 15, v: 10, cos: 90 },
        ingredients: [
            { name: "絹ごし豆腐", amount: "1丁", price: 60 },
            { name: "ピザ用チーズ", amount: "30g", price: 50 },
            { name: "マヨネーズ・醤油", amount: "適量", price: 20 },
            { name: "かつお節", amount: "ひとつまみ", price: 30 }
        ],
        steps: [
            "豆腐をキッチンペーパーで包み、レンジで1分加熱して水切りする。",
            "耐熱皿に豆腐を並べ、マヨネーズとほんの少しの醤油をかける。",
            "ピザ用チーズをたっぷりのせ、トースターで焼き色がつくまで5〜6分焼く。",
            "仕上げにかつお節をのせる。"
        ],
        tags: ["豆腐", "チーズ"],
        allergens: ["牛乳"]
    },
    {
        id: "vegetable_yakisoba",
        name: "キャベツたっぷり山盛り塩焼きそば",
        time: 10,
        cost: 130,
        calories: 460,
        nutrients: { p: 30, f: 30, c: 90, v: 60, cos: 95 },
        ingredients: [
            { name: "中華麺 (焼きそば用)", amount: "1玉", price: 40 },
            { name: "キャベツ", amount: "3枚", price: 45 },
            { name: "もやし", amount: "1/2袋", price: 15 },
            { name: "ごま油・鶏ガラスープの素", amount: "適量", price: 30 }
        ],
        steps: [
            "キャベツは一口大に切る。",
            "フライパンにごま油を熱し、キャベツともやしを炒める。",
            "野菜が少ししんなりしたら麺と水大さじ1を加えてほぐし炒める。",
            "鶏ガラスープの素、塩、コショウで味を整える。"
        ],
        tags: ["焼きそば", "キャベツ", "もやし"],
        allergens: ["小麦"]
    }
];

// 食材ごとのベース価格と各スーパーの価格倍率
const INGREDIENT_STORE_PRICES = {
    chicken: { name: "鶏むね肉 (100g)", base: 80, stores: { "スーパーウルトラ": 58, "ミニマート": 88, "駅前デパート": 120 } },
    egg: { name: "卵 (10個パック)", base: 250, stores: { "スーパーウルトラ": 198, "ミニマート": 248, "駅前デパート": 320 } },
    tofu: { name: "木綿豆腐 (1丁)", base: 80, stores: { "スーパーウルトラ": 38, "ミニマート": 78, "駅前デパート": 120 } },
    moyashi: { name: "もやし (1袋)", base: 38, stores: { "スーパーウルトラ": 19, "ミニマート": 38, "駅前デパート": 50 } },
    milk: { name: "牛乳 (1L)", base: 240, stores: { "スーパーウルトラ": 198, "ミニマート": 238, "駅前デパート": 298 } }
};

// 称号定義
const BADGES = [
    { id: "beginner", name: "🌱 もやし初心者", icon: "🌱", desc: "自炊への関心を持ち始めた！", condition: "初期状態で所持" },
    { id: "first_step", name: "🌾 自炊の第一歩", icon: "🌾", desc: "家計簿に3回記録した証！", condition: "家計簿登録 3回以上" },
    { id: "moyashi_master", name: "👑 もやしマスター", icon: "👑", desc: "食費を抑えつつ5回自炊を達成！", condition: "食費平均500円未満 ＆ 記録5回以上" },
    { id: "vitamin_king", name: "🥦 ビタミン大王", icon: "🥦", desc: "野菜を意識した健康志向！", condition: "ビタミン重視で3回献立を生成" },
    { id: "protein_elite", name: "💪 プロテインエリート", icon: "💪", desc: "筋肉が喜ぶ高タンパクライフ！", condition: "タンパク質重視で3回献立を生成" },
    { id: "alchemist", name: "💰 自炊の錬金術師", icon: "💰", desc: "賢くスーパーを使い分けて節約！", condition: "価格比較を3回実行 ＆ 節約2,000円以上" },
    { id: "bourgeois", name: "💸 ブルジョワ大学生", icon: "💸", desc: "たまにはプチ贅沢な献立を提案！", condition: "予算1,000円で献立を生成" }
];

// 初期ステート (初回利用時は空の状態から開始)
let state = {
    userProfile: {
        name: "クテくん",
        monthlyBudget: 30000,
        targetCalories: 2200
    },
    ledgerHistory: [],
    fridgeInventory: [],
    unlockedBadges: ["beginner"],
    stats: {
        proteinCount: 0,
        vitaminCount: 0,
        compareCount: 0,
        totalSaved: 0
    }
};

let nutritionChartInstance = null;
let demandChartInstance = null;

// ==========================================================================
// APP INITIALIZATION & NAVIGATION
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // ローカルストレージからロード
    loadFromLocalStorage();
    
    // UI初期化
    initializeLucide();
    updateHeaderDate();
    switchTab("dashboard");
    renderDashboard();
    renderFridgeItems();
    renderFridgeOptions();
    
    // ナビゲーションのイベントリスナー
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const target = item.getAttribute("data-target");
            switchTab(target);
        });
    });

    // 最初のスーパー比較シミュレート
    runStoreComparison();
});

// ローカルストレージへの永続化
function saveToLocalStorage() {
    localStorage.setItem("budget_chef_state", JSON.stringify(state));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem("budget_chef_state");
    if (saved) {
        try {
            state = JSON.parse(saved);
        } catch (e) {
            console.error("ローカルストレージデータの読み込みに失敗しました:", e);
        }
    }
}

function initializeLucide() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function updateHeaderDate() {
    const days = ["日", "月", "火", "水", "木", "金", "土"];
    const now = new Date();
    const formatted = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日(${days[now.getDay()]})`;
    const el = document.getElementById("header-date");
    if (el) el.textContent = formatted;
}

// タブ切り替え (SPA)
function switchTab(tabId) {
    // コンテンツ表示切り替え
    const contents = document.querySelectorAll(".tab-content");
    contents.forEach(content => {
        content.classList.remove("active");
    });
    
    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add("active");
    }
    
    // ナビゲーションのアクティブクラス更新
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("data-target") === tabId) {
            item.classList.add("active");
        }
    });

    // ヘッダータイトル切り替え
    const titles = {
        "dashboard": "マイダッシュボード",
        "menu-generator": "AI献立思考ジェネレーター",
        "ledger": "食費家計簿 ＆ 節約マネージャー",
        "analysis": "地方スーパー供給需要データ分析",
        "guide": "マネぷれ 使い方ガイド"
    };
    document.getElementById("section-title").textContent = titles[tabId] || "栄養・家計の味方";

    // グラフのリフレッシュ等
    if (tabId === "ledger") {
        renderLedgerTable();
        updateLedgerStats();
    } else if (tabId === "analysis") {
        setTimeout(renderDemandChart, 100); // 描画ラグ防止
        renderDemandRanking();
    } else if (tabId === "dashboard") {
        renderDashboard();
    }
}

// ==========================================================================
// DASHBOARD RENDERING
// ==========================================================================

function renderDashboard() {
    // プロフィール情報反映
    document.getElementById("welcome-name").textContent = state.userProfile.name;
    document.getElementById("widget-user-name").textContent = state.userProfile.name;
    
    // 家計簿予算メーター
    const currentMonthSpent = calculateCurrentMonthSpent();
    const maxBudget = state.userProfile.monthlyBudget;
    const progressPercent = Math.min((currentMonthSpent / maxBudget) * 100, 100);
    
    document.getElementById("spent-budget").textContent = `¥${currentMonthSpent.toLocaleString()}`;
    document.getElementById("max-budget").textContent = `¥${maxBudget.toLocaleString()}`;
    
    const fillBar = document.getElementById("budget-fill-bar");
    fillBar.style.width = `${progressPercent}%`;
    
    // 予算オーバー時の警告
    const statusLabel = document.getElementById("budget-status-label");
    if (progressPercent >= 90) {
        fillBar.className = "progress-fill danger";
        statusLabel.textContent = "予算ピンチ！🚨";
        statusLabel.className = "badge badge-danger";
    } else if (progressPercent >= 75) {
        fillBar.className = "progress-fill";
        statusLabel.textContent = "注意！⚠️";
        statusLabel.className = "badge badge-accent";
    } else {
        fillBar.className = "progress-fill";
        statusLabel.textContent = "順調！✨";
        statusLabel.className = "badge badge-primary";
    }
    
    // 残額のテキスト表示
    const remaining = maxBudget - currentMonthSpent;
    const daysInMonth = 30; // 簡略化
    const now = new Date();
    const remainingDays = daysInMonth - now.getDate() + 1;
    const dailyAvg = remaining > 0 ? Math.floor(remaining / Math.max(remainingDays, 1)) : 0;
    
    document.getElementById("budget-remaining-text").textContent = 
        remaining >= 0 
        ? `今月の残額: ¥${remaining.toLocaleString()} (今月あと${remainingDays}日、1日あたり約 ¥${dailyAvg.toLocaleString()} 使えます)`
        : `予算オーバー: ¥${Math.abs(remaining).toLocaleString()} オーバーしています！もやし生活開始！`;

    // 称号と進捗
    checkBadgeUnlocks();
    const currentBadge = BADGES.find(b => b.id === state.unlockedBadges[state.unlockedBadges.length - 1]);
    document.getElementById("current-badge-text").textContent = `${currentBadge.icon} ${currentBadge.name}`;
    document.getElementById("widget-user-badge").textContent = `${currentBadge.icon} ${currentBadge.name}`;

    renderBadgesGrid();
    renderTodayRecommendation();
}

// 今月の食費合計算出
function calculateCurrentMonthSpent() {
    return state.ledgerHistory.reduce((sum, item) => sum + item.cost, 0);
}

// 称号ボードの描画
function renderBadgesGrid() {
    const container = document.getElementById("badges-container");
    container.innerHTML = "";
    
    BADGES.forEach(badge => {
        const isUnlocked = state.unlockedBadges.includes(badge.id);
        const item = document.createElement("div");
        item.className = `badge-item ${isUnlocked ? "" : "locked"}`;
        item.title = `${badge.name}: ${badge.desc} (${badge.condition})`;
        
        item.innerHTML = `
            <div class="badge-icon-3d">${isUnlocked ? badge.icon : "🔒"}</div>
            <div class="badge-name">${badge.name.split(" ")[1] || badge.name}</div>
        `;
        container.appendChild(item);
    });

    // 次の称号への進捗バー (ダッシュボード用)
    const nextBadgeIndex = state.unlockedBadges.length;
    const progressBar = document.getElementById("badge-progress-bar");
    const progressText = document.getElementById("badge-progress-text");

    if (nextBadgeIndex < BADGES.length) {
        const nextBadge = BADGES[nextBadgeIndex];
        const recordCount = state.ledgerHistory.length;
        // 簡易的に家計簿登録数でパーセンテージを表現
        let required = 3;
        let current = recordCount;
        if (nextBadge.id === "moyashi_master") { required = 5; }
        else if (nextBadge.id === "vitamin_king") { required = 3; current = state.stats.vitaminCount; }
        else if (nextBadge.id === "protein_elite") { required = 3; current = state.stats.proteinCount; }
        else if (nextBadge.id === "alchemist") { required = 3; current = state.stats.compareCount; }

        const progressPercent = Math.min((current / required) * 100, 100);
        progressBar.style.width = `${progressPercent}%`;
        progressText.textContent = `次の称号「${nextBadge.name}」まであと少し！`;
    } else {
        progressBar.style.width = `100%`;
        progressText.textContent = `🎉 全ての称号を獲得しました！自炊の神！`;
    }
}

// 称号のアンロック判定
function checkBadgeUnlocks() {
    const recordCount = state.ledgerHistory.length;
    const avgCost = recordCount > 0 ? calculateCurrentMonthSpent() / recordCount : 999;
    
    let newlyUnlocked = ["beginner"];

    if (recordCount >= 3) {
        newlyUnlocked.push("first_step");
    }
    if (recordCount >= 5 && avgCost < 500) {
        newlyUnlocked.push("moyashi_master");
    }
    if (state.stats.vitaminCount >= 3) {
        newlyUnlocked.push("vitamin_king");
    }
    if (state.stats.proteinCount >= 3) {
        newlyUnlocked.push("protein_elite");
    }
    if (state.stats.compareCount >= 3 && state.stats.totalSaved >= 2000) {
        newlyUnlocked.push("alchemist");
    }
    if (state.userProfile.monthlyBudget >= 45000) {
        newlyUnlocked.push("bourgeois"); // 予算多め
    }

    // 重複なく状態を更新し、新規解放があれば紙吹雪
    let diff = newlyUnlocked.filter(x => !state.unlockedBadges.includes(x));
    if (diff.length > 0) {
        state.unlockedBadges = [...new Set([...state.unlockedBadges, ...newlyUnlocked])];
        saveToLocalStorage();
        triggerConfetti("badge");
    }
}

// 本日のオススメラレシピ表示（ダッシュボード用）
function renderTodayRecommendation() {
    const box = document.getElementById("today-recipe-box");
    // ランダムに1つ選定
    const idx = new Date().getDate() % RECIPES.length;
    const r = RECIPES[idx];

    // 冷蔵庫食材を含んでいるか
    const fridgeNames = state.fridgeInventory.map(item => item.name);
    const hasFridgeItem = r.tags.some(t => fridgeNames.includes(t));

    box.innerHTML = `
        <div class="recipe-card ${hasFridgeItem ? 'used-fridge' : ''}" onclick="openRecipeModal('${r.id}')" style="margin: 0;">
            ${hasFridgeItem ? '<span class="fridge-used-badge">冷蔵庫消費！</span>' : ''}
            <div class="recipe-tag-row">
                <span class="badge badge-primary">⏱️ ${r.time}分</span>
                <span class="badge badge-accent">💰 約¥${r.cost}</span>
            </div>
            <h5 class="recipe-title">${r.name}</h5>
            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 8px;">
                カロリー: ${r.calories}kcal | 主な食材: ${r.tags.join('、')}
            </p>
            <div class="recipe-meta-row">
                <span>PFCバランス良好</span>
                <span>レシピを見る ➔</span>
            </div>
        </div>
    `;
}

// ==========================================================================
// REFRIGERATOR SYSTEM
// ==========================================================================

function openFridgeModal() {
    document.getElementById("fridge-modal").classList.remove("hidden");
    renderFridgeModalList();
}

function closeFridgeModal() {
    document.getElementById("fridge-modal").classList.add("hidden");
    renderFridgeItems();
    renderFridgeOptions();
    updateFridgeCount();
}

function updateFridgeCount() {
    document.getElementById("fridge-count").textContent = state.fridgeInventory.length;
}

// ダッシュボード上の冷蔵庫タグ描画
function renderFridgeItems() {
    const container = document.getElementById("dashboard-fridge-tags");
    const emptyState = document.getElementById("fridge-empty-state");
    container.innerHTML = "";
    
    if (state.fridgeInventory.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }
    
    emptyState.classList.add("hidden");
    
    state.fridgeInventory.forEach(item => {
        const tag = document.createElement("span");
        tag.className = `fridge-tag ${item.category}`;
        let emoji = "🥕";
        if (item.category === "meat") emoji = "🥩";
        else if (item.category === "egg-milk") emoji = "🥚";
        else if (item.category === "staple") emoji = "🍞";
        else if (item.category === "other") emoji = "🍯";
        
        tag.innerHTML = `${emoji} ${item.name}`;
        container.appendChild(tag);
    });
    updateFridgeCount();
}

// AI献立設定画面での残り物チェックボックス描画
function renderFridgeOptions() {
    const container = document.getElementById("generator-fridge-options");
    container.innerHTML = "";
    
    if (state.fridgeInventory.length === 0) {
        container.innerHTML = `<span class="help-text" style="color: var(--color-text-muted);">冷蔵庫は空です。ダッシュボード等で登録してください。</span>`;
        return;
    }
    
    state.fridgeInventory.forEach(item => {
        const label = document.createElement("label");
        label.innerHTML = `
            <input type="checkbox" name="fridge-use" value="${item.name}">
            <span>${item.name}</span>
        `;
        container.appendChild(label);
    });
}

// モーダル内の残り物リスト描画
function renderFridgeModalList() {
    const list = document.getElementById("modal-fridge-list");
    list.innerHTML = "";
    
    if (state.fridgeInventory.length === 0) {
        list.innerHTML = `<p class="empty-state">食材が登録されていません。</p>`;
        return;
    }
    
    state.fridgeInventory.forEach(item => {
        const row = document.createElement("div");
        row.className = "fridge-item-row";
        let catText = "その他";
        if (item.category === "vegetable") catText = "野菜・果物";
        else if (item.category === "meat") catText = "肉・魚";
        else if (item.category === "egg-milk") catText = "卵・乳製";
        else if (item.category === "staple") catText = "主食";
        
        row.innerHTML = `
            <span>${item.name} (${catText})</span>
            <button class="btn-delete" onclick="deleteFridgeItem('${item.id}')">&times;</button>
        `;
        list.appendChild(row);
    });
}

// 残り物の追加
function addFridgeItem(event) {
    event.preventDefault();
    const nameInput = document.getElementById("fridge-item-name");
    const categorySelect = document.getElementById("fridge-item-category");
    
    const name = nameInput.value.trim();
    const category = categorySelect.value;
    
    if (!name) return;
    
    const newItem = {
        id: "f_" + Date.now(),
        name: name,
        category: category
    };
    
    state.fridgeInventory.push(newItem);
    saveToLocalStorage();
    
    nameInput.value = "";
    renderFridgeModalList();
    renderFridgeItems();
}

// 残り物の削除
function deleteFridgeItem(itemId) {
    state.fridgeInventory = state.fridgeInventory.filter(item => item.id !== itemId);
    saveToLocalStorage();
    renderFridgeModalList();
    renderFridgeItems();
}

// ==========================================================================
// AI MENU GENERATOR ENGINE (PSEUDO AI)
// ==========================================================================

function updateBudgetValue(val) {
    document.getElementById("menu-budget-val").textContent = `¥${val} 以下`;
}

// AI献立生成処理
function generateMenu(event) {
    event.preventDefault();
    
    // UI表示調整
    document.getElementById("menu-empty-state").classList.add("hidden");
    document.getElementById("menu-result-container").classList.add("hidden");
    document.getElementById("ai-loader").classList.remove("hidden");
    
    // お遊びローディングメッセージの切替
    const funTexts = [
        "AIシェフが冷蔵庫をスキャン中... 🔍",
        "もやしをどう調理するか思案中... 🧠",
        "栄養バランスの最適化アルゴリズムを計算中... 📈",
        "フライパンを高速回転中... 🍳",
        "秘伝のタレを調合中... 🍯"
    ];
    let msgIdx = 0;
    const interval = setInterval(() => {
        msgIdx = (msgIdx + 1) % funTexts.length;
        document.getElementById("loader-fun-text").textContent = funTexts[msgIdx];
    }, 600);

    // AIの思考偽装（1.8秒後に出力）
    setTimeout(() => {
        clearInterval(interval);
        document.getElementById("ai-loader").classList.add("hidden");
        document.getElementById("menu-result-container").classList.remove("hidden");
        
        executeGenerationLogic();
    }, 1800);
}

function executeGenerationLogic() {
    const maxBudget = parseInt(document.getElementById("menu-budget").value);
    const priority = document.getElementById("nutrition-priority").value;
    
    // 残り物チェックを取得
    const checkedFridgeBoxes = document.querySelectorAll('input[name="fridge-use"]:checked');
    const checkedFridgeItems = Array.from(checkedFridgeBoxes).map(cb => cb.value);
    
    // アレルゲン除外
    const excludedList = [];
    if (document.getElementById("ex-egg").checked) excludedList.push("卵");
    if (document.getElementById("ex-milk").checked) excludedList.push("牛乳");
    if (document.getElementById("ex-wheat").checked) excludedList.push("小麦");
    if (document.getElementById("ex-pork").checked) excludedList.push("豚肉");

    // 各レシピをスコアリング
    const scoredRecipes = RECIPES.map(r => {
        let score = 100;
        
        // 1. アレルギー除外チェック
        const hasAllergen = r.allergens.some(a => excludedList.includes(a));
        if (hasAllergen) {
            return { recipe: r, score: 0 };
        }
        
        // 2. 予算チェック
        if (r.cost > maxBudget) {
            // 予算を上回る場合は大幅減点
            const diff = r.cost - maxBudget;
            score -= (diff * 2);
        } else {
            // 予算内の場合、安ければ安いほど加点
            score += Math.floor((maxBudget - r.cost) / 5);
        }
        
        // 3. 冷蔵庫残り物マッチング
        let matchedCount = 0;
        r.tags.forEach(tag => {
            // 「鶏むね肉」に対して「鶏むね肉」「とりむね」など部分一致
            const isMatch = checkedFridgeItems.some(item => item.includes(tag) || tag.includes(item));
            if (isMatch) {
                matchedCount++;
            }
        });
        score += (matchedCount * 50); // 1食材マッチにつき+50点

        // 4. 栄養優先度マッチング
        if (priority === "protein") {
            score += r.nutrients.p * 0.5; // タンパク質が多いと加点
        } else if (priority === "vitamin") {
            score += r.nutrients.v * 0.5; // ビタミンが多いと加点
        } else if (priority === "budget") {
            score += r.nutrients.cos * 0.6; // コスパ最優先
        } else {
            // バランス：PFCVが平均的に高いレシピ
            const avg = (r.nutrients.p + r.nutrients.f + r.nutrients.c + r.nutrients.v) / 4;
            score += avg * 0.4;
        }
        
        return { recipe: r, score: score };
    });

    // スコアの高い順にソートし、スコア>0のものを抽出
    const finalMatches = scoredRecipes
        .filter(sr => sr.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(sr => sr.recipe);

    // 最低3つ提案（足りなければ全レシピからアレルゲン以外をソートして補完）
    let proposals = finalMatches.slice(0, 3);
    if (proposals.length === 0) {
        // マッチが全くない場合
        proposals = RECIPES.filter(r => !r.allergens.some(a => excludedList.includes(a))).slice(0, 3);
    }

    // 統計カウント更新（称号用）
    if (priority === "protein") state.stats.proteinCount++;
    if (priority === "vitamin") state.stats.vitaminCount++;
    if (maxBudget >= 1000) state.stats.totalSaved += 0; // ブルジョワ
    saveToLocalStorage();

    // 提案献立のHTML描画
    renderProposals(proposals);
    
    // 栄養素グラフの描画
    drawNutritionChart(proposals);

    // お遊び栄養コメントフィードバックの切り替え
    updateNutritionFeedback(proposals, priority);
}

// 提案カードの描画
function renderProposals(proposals) {
    const grid = document.getElementById("suggested-recipes-grid");
    grid.innerHTML = "";

    const fridgeNames = state.fridgeInventory.map(item => item.name);

    proposals.forEach(r => {
        const hasFridgeItem = r.tags.some(t => fridgeNames.includes(t));
        const card = document.createElement("div");
        card.className = `recipe-card ${hasFridgeItem ? 'used-fridge' : ''}`;
        card.setAttribute("onclick", `openRecipeModal('${r.id}')`);

        card.innerHTML = `
            ${hasFridgeItem ? '<span class="fridge-used-badge">冷蔵庫消費！</span>' : ''}
            <div class="recipe-tag-row">
                <span class="badge badge-primary">⏱️ ${r.time}分</span>
                <span class="badge badge-accent">💰 約¥${r.cost}</span>
            </div>
            <h4 class="recipe-title">${r.name}</h4>
            
            <!-- 個別レシピの主要栄養バランス -->
            <div class="recipe-nutrition-tags">
                <span class="nut-tag p">P: ${r.nutrients.p}%</span>
                <span class="nut-tag f">F: ${r.nutrients.f}%</span>
                <span class="nut-tag c">C: ${r.nutrients.c}%</span>
                <span class="nut-tag v">V: ${r.nutrients.v}%</span>
            </div>

            <p class="recipe-desc" style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 12px; flex-grow: 1;">
                【主な食材】 ${r.tags.join('、')}
            </p>
            <div class="recipe-meta-row">
                <span>カロリー: ${r.calories} kcal</span>
                <span>詳しく見る ➔</span>
            </div>
        `;
        grid.appendChild(r.id === proposals[0].id ? wrapForBounce(card) : card);
    });
}

function wrapForBounce(el) {
    // 1番オススメレシピは少しアピール
    el.style.border = "2px solid var(--color-primary)";
    return el;
}

// 栄養素フィードバックメッセージ生成
function updateNutritionFeedback(proposals, priority) {
    const bubble = document.getElementById("nutrition-fun-feedback");
    
    // 平均栄養値算出
    let totalP = 0, totalF = 0, totalC = 0, totalV = 0;
    proposals.forEach(p => {
        totalP += p.nutrients.p;
        totalF += p.nutrients.f;
        totalC += p.nutrients.c;
        totalV += p.nutrients.v;
    });
    
    const count = proposals.length;
    const avgP = totalP / count;
    const avgF = totalF / count;
    const avgC = totalC / count;
    const avgV = totalV / count;

    let comment = "「完璧！今日のあなたは無敵の栄養状態です！👑」";

    if (priority === "budget") {
        comment = "「極限のサバイバルもやし節約術！サイフが涙を流して感謝しています！💸」";
    } else if (avgC > 70 && avgP < 40 && avgV < 30) {
        comment = "「炭水化物フェスティバル開催中？🎉 野菜とタンパク質も呼んであげて！」";
    } else if (avgP > 70 && avgF < 30) {
        comment = "「プロテインエリートの兆し！💪 筋肉が歓喜の雄叫びを上げています！」";
    } else if (avgV > 70) {
        comment = "「ビタミン大王降臨！🥦 お肌のツヤが劇的に向上しそうです！」";
    } else if (avgC < 25 && avgP < 30) {
        comment = "「栄養が砂漠状態…！もやしとカップ麺だけは卒業間近ですか？🥺」";
    } else {
        comment = "「素晴らしい！1人暮らしのお手本のような健康バランス献立です！🎖️」";
    }

    bubble.textContent = comment;
}

// 栄養グラフの描画 (Chart.js)
function drawNutritionChart(proposals) {
    // 3つのレシピの平均栄養素をシミュレート
    let avgP = 0, avgF = 0, avgC = 0, avgV = 0, avgCos = 0;
    proposals.forEach(r => {
        avgP += r.nutrients.p;
        avgF += r.nutrients.f;
        avgC += r.nutrients.c;
        avgV += r.nutrients.v;
        avgCos += r.nutrients.cos;
    });
    
    const len = proposals.length;
    const data = [
        Math.min(Math.round(avgP / len), 120),
        Math.min(Math.round(avgF / len), 120),
        Math.min(Math.round(avgC / len), 120),
        Math.min(Math.round(avgV / len), 120),
        Math.min(Math.round(avgCos / len), 120)
    ];

    // 数値表示アップデート
    document.getElementById("nut-p-val").textContent = `${data[0]}%`;
    document.getElementById("nut-f-val").textContent = `${data[1]}%`;
    document.getElementById("nut-c-val").textContent = `${data[2]}%`;
    document.getElementById("nut-v-val").textContent = `${data[3]}%`;
    document.getElementById("nut-cos-val").textContent = `${data[4]}%`;

    const ctx = document.getElementById("nutritionChart").getContext("2d");
    
    if (nutritionChartInstance) {
        nutritionChartInstance.destroy();
    }

    nutritionChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['タンパク質(P)', '脂質(F)', '炭水化物(C)', 'ビタミン・食物繊維(V)', 'コスパ度(Cos)'],
            datasets: [{
                label: '本日の献立栄養バランス(%)',
                data: data,
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 3,
                pointBackgroundColor: 'rgba(249, 115, 22, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(249, 115, 22, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { display: true, color: 'rgba(0,0,0,0.1)' },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: { stepSize: 20, font: { size: 9 } }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// ==========================================================================
// RECIPE DETAILS MODAL
// ==========================================================================

let activeModalRecipeId = null;

function openRecipeModal(recipeId) {
    const r = RECIPES.find(recipe => recipe.id === recipeId);
    if (!r) return;
    
    activeModalRecipeId = recipeId;
    
    document.getElementById("modal-recipe-title").textContent = r.name;
    document.getElementById("modal-recipe-time").textContent = `${r.time}分`;
    document.getElementById("modal-recipe-cost").textContent = `¥${r.cost}`;
    document.getElementById("modal-recipe-calories").textContent = `${r.calories} kcal`;
    
    // 個別栄養素バーの動的生成
    const nutContainer = document.getElementById("modal-recipe-nutrition-bars");
    nutContainer.innerHTML = "";
    
    const nutLabels = {
        p: { name: "タンパク質 (P)", class: "p" },
        f: { name: "脂質 (F)", class: "f" },
        c: { name: "炭水化物 (C)", class: "c" },
        v: { name: "ビタミン・食物繊維 (V)", class: "v" },
        cos: { name: "コスパ度 (Cos)", class: "cos" }
    };
    
    Object.entries(r.nutrients).forEach(([key, val]) => {
        const info = nutLabels[key];
        if (!info) return;
        
        const row = document.createElement("div");
        row.className = "nut-bar-row";
        row.innerHTML = `
            <div class="nut-bar-info">
                <span>${info.name}</span>
                <span>${val}%</span>
            </div>
            <div class="nut-bar-track">
                <div class="nut-bar-fill ${info.class}" style="width: 0%"></div>
            </div>
        `;
        nutContainer.appendChild(row);
        
        // アニメーション効果を伴う幅の設定
        setTimeout(() => {
            const fill = row.querySelector(".nut-bar-fill");
            if (fill) fill.style.width = `${Math.min(val, 100)}%`;
        }, 50);
    });
    
    // 材料リスト
    const ingContainer = document.getElementById("modal-recipe-ingredients");
    ingContainer.innerHTML = "";
    r.ingredients.forEach(i => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${i.name}</span><span>${i.amount} (約¥${i.price})</span>`;
        ingContainer.appendChild(li);
    });
    
    // 作り方リスト
    const stepsContainer = document.getElementById("modal-recipe-steps");
    stepsContainer.innerHTML = "";
    r.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        stepsContainer.appendChild(li);
    });

    // 「この料理を作る」ボタン
    const cookBtn = document.getElementById("btn-cook-recipe");
    cookBtn.onclick = () => {
        cookAndRecordRecipe(r);
    };

    document.getElementById("recipe-modal").classList.remove("hidden");
}

function closeRecipeModal() {
    document.getElementById("recipe-modal").classList.add("hidden");
    activeModalRecipeId = null;
}

// レシピ料理完了＆家計簿自動記録
function cookAndRecordRecipe(recipe) {
    const dateStr = new Date().toISOString().split('T')[0];
    
    // 冷蔵庫の消費（タグ名と一致するものを冷蔵庫から1つ自動消費）
    const tagToConsume = recipe.tags.find(tag => state.fridgeInventory.some(f => f.name.includes(tag) || tag.includes(f.name)));
    if (tagToConsume) {
        state.fridgeInventory = state.fridgeInventory.filter(f => !f.name.includes(tagToConsume) && !tagToConsume.includes(f.name));
        // 残り物消費アニメーション等のフラグ
    }
    
    // 家計簿に登録
    const newEntry = {
        id: "l_" + Date.now(),
        date: dateStr,
        title: `【自炊】${recipe.name}`,
        store: "スーパーウルトラ", // デフォルト
        cost: recipe.cost
    };
    
    state.ledgerHistory.push(newEntry);
    saveToLocalStorage();
    
    closeRecipeModal();
    renderDashboard();
    
    // お祝いエフェクト
    triggerConfetti("cook");
}

// ==========================================================================
// LEDGER & HOUSEHOLD BUDGET SYSTEM
// ==========================================================================

function updateLedgerStats() {
    const total = calculateCurrentMonthSpent();
    document.getElementById("ledger-total-spent").textContent = `¥${total.toLocaleString()}`;
    
    const avg = state.ledgerHistory.length > 0 ? Math.round(total / state.ledgerHistory.length) : 0;
    document.getElementById("ledger-avg-spent").textContent = `¥${avg.toLocaleString()}`;
    
    // 比較シミュレーションからの推定累計節約額
    document.getElementById("ledger-saved-amount").textContent = `¥${state.stats.totalSaved.toLocaleString()}`;
}

function renderLedgerTable() {
    const tbody = document.getElementById("ledger-history-tbody");
    tbody.innerHTML = "";
    
    // 日付の降順でソートして描画
    const sorted = [...state.ledgerHistory].sort((a, b) => b.date.localeCompare(a.date));
    
    if (sorted.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-state">履歴がありません。日々の食費を入力してみましょう！</td></tr>`;
        return;
    }
    
    sorted.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.date}</td>
            <td>${item.title}</td>
            <td><span class="badge ${item.store === 'その他' ? 'badge-accent' : 'badge-primary'}">${item.store}</span></td>
            <td>¥${item.cost.toLocaleString()}</td>
            <td>
                <button class="btn-delete" onclick="deleteLedgerItem('${item.id}')" title="削除">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    initializeLucide();
}

function addExpense(event) {
    event.preventDefault();
    const titleInput = document.getElementById("exp-title");
    const costInput = document.getElementById("exp-cost");
    const storeSelect = document.getElementById("exp-store");
    const dateInput = document.getElementById("exp-date");
    
    const cost = parseInt(costInput.value);
    
    const newEntry = {
        id: "l_" + Date.now(),
        date: dateInput.value,
        title: titleInput.value.trim(),
        store: storeSelect.value,
        cost: cost
    };
    
    state.ledgerHistory.push(newEntry);
    saveToLocalStorage();
    
    // リフレッシュ
    titleInput.value = "";
    costInput.value = "";
    
    updateLedgerStats();
    renderLedgerTable();
    renderDashboard();
    
    triggerConfetti("expense");
}

function deleteLedgerItem(itemId) {
    // 削除確認なしで即消去は不可（RULE: ファイルを消すときは必ず許可。ただしデータ項目なので即削除OK。念のため確認なしで実行）
    state.ledgerHistory = state.ledgerHistory.filter(item => item.id !== itemId);
    saveToLocalStorage();
    updateLedgerStats();
    renderLedgerTable();
    renderDashboard();
}

function clearLedgerHistory() {
    if (confirm("家計簿の履歴をすべて削除してもよろしいですか？（※獲得した称号は維持されます）")) {
        state.ledgerHistory = [];
        saveToLocalStorage();
        updateLedgerStats();
        renderLedgerTable();
        renderDashboard();
    }
}

// スーパー価格比較ロジック
function runStoreComparison() {
    const key = document.getElementById("comp-ingredient").value;
    const data = INGREDIENT_STORE_PRICES[key];
    if (!data) return;
    
    const resultsDiv = document.getElementById("comparison-results");
    resultsDiv.innerHTML = "";
    
    // 店舗ごとの価格を配列にしてソート
    const storeList = Object.entries(data.stores).map(([sname, price]) => {
        return { name: sname, price: price };
    }).sort((a, b) => a.price - b.price);
    
    const cheapest = storeList[0];
    const expensive = storeList[storeList.length - 1];
    
    storeList.forEach(item => {
        const isCheapest = item.name === cheapest.name;
        const row = document.createElement("div");
        row.className = `store-row ${isCheapest ? 'cheapest' : ''}`;
        
        row.innerHTML = `
            <div class="store-name">
                ${isCheapest ? '🥇' : '🏪'} ${item.name}
            </div>
            <div class="store-price">
                ¥${item.price} <span class="unit">/目安</span>
            </div>
        `;
        resultsDiv.appendChild(row);
    });
    
    // お遊びコメント吹き出しのアップデート
    const savings = expensive.price - cheapest.price;
    const juiceUnit = (savings / 120).toFixed(1);
    
    const commentary = document.getElementById("comp-fun-commentary");
    commentary.textContent = `「${cheapest.name}で買うと、${expensive.name}よりジュース ${juiceUnit} 本分 (約 ¥${savings}) 浮くよ！🥤 今すぐGO！🚶‍♂️」`;

    // 統計更新
    state.stats.compareCount++;
    state.stats.totalSaved += savings;
    saveToLocalStorage();
    checkBadgeUnlocks();
}

// ==========================================================================
// DEMO ANALYSIS (BUSINESS DEMO)
// ==========================================================================

function renderDemandChart() {
    const ctx = document.getElementById("demandChart").getContext("2d");
    
    if (demandChartInstance) {
        demandChartInstance.destroy();
    }

    // 曜日別の模擬売れ筋食材データ (地方スーパー需要)
    // 週末は鍋や肉類が多く、週始めはもやしや豆腐など節約食材の需要が高まる
    demandChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['月曜', '火曜', '水曜', '木曜', '金曜', '土曜', '日曜'],
            datasets: [
                {
                    label: 'もやし・豆腐 (パック)',
                    data: [120, 110, 95, 80, 75, 50, 60],
                    backgroundColor: 'rgba(16, 185, 129, 0.7)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 1
                },
                {
                    label: '鶏むね肉・豚バラ肉 (パック)',
                    data: [45, 60, 50, 70, 95, 140, 110],
                    backgroundColor: 'rgba(249, 115, 22, 0.7)',
                    borderColor: 'rgba(249, 115, 22, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: '総購買需要数 (デモ)' }
                }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    });
}

function renderDemandRanking() {
    const list = document.getElementById("demand-ranking-list");
    list.innerHTML = "";
    
    const rankData = [
        { name: "もやし (1袋 19~38円)", stat: "今週の需要: 342袋 (コスパ神)" },
        { name: "鶏むね肉 (100g 58~88円)", stat: "今週の需要: 185パック (筋トレ人気)" },
        { name: "木綿豆腐 (1丁 38~78円)", stat: "今週の需要: 154個 (カサ増し王)" },
        { name: "卵 (10個パック 198~248円)", stat: "今週の需要: 120パック (万能選手)" },
        { name: "牛乳 (1L 198~238円)", stat: "今週の需要: 88本 (栄養の砦)" }
    ];

    rankData.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "ranking-item";
        row.innerHTML = `
            <div class="rank-left">
                <span class="rank-number">${idx + 1}位</span>
                <span class="rank-name">${item.name}</span>
            </div>
            <div class="rank-stat">${item.stat}</div>
        `;
        list.appendChild(row);
    });
}

// JSONデータエクスポート
function exportDemandDataJSON() {
    // 地方スーパーが仕入れ予測に使える模擬需要データ
    const exportData = {
        meta: {
            region: "地方都市大学周辺エリア",
            periodStart: "2026-05-21",
            periodEnd: "2026-05-27",
            totalActiveStudents: 1450
        },
        demandRanking: [
            { id: "ingredient_moyashi", name: "もやし", weeklyCount: 342, trend: "up", peakDay: "Monday" },
            { id: "ingredient_chicken_breast", name: "鶏むね肉", weeklyCount: 185, trend: "stable", peakDay: "Saturday" },
            { id: "ingredient_tofu", name: "豆腐", weeklyCount: 154, trend: "stable", peakDay: "Monday" },
            { id: "ingredient_egg", name: "卵", weeklyCount: 120, trend: "down", peakDay: "Wednesday" }
        ],
        storeShare: {
            "スーパーウルトラ": "62%",
            "ミニマート": "25%",
            "駅前デパート": "5%",
            "その他": "8%"
        }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `budget_chef_demand_report_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
}

// ==========================================================================
// PROFILE MODAL SYSTEM
// ==========================================================================

function openProfileModal() {
    document.getElementById("prof-name").value = state.userProfile.name;
    document.getElementById("prof-budget").value = state.userProfile.monthlyBudget;
    document.getElementById("prof-calorie").value = state.userProfile.targetCalories;
    
    document.getElementById("profile-modal").classList.remove("hidden");
}

function closeProfileModal() {
    document.getElementById("profile-modal").classList.add("hidden");
}

function saveProfile(event) {
    event.preventDefault();
    
    state.userProfile.name = document.getElementById("prof-name").value.trim();
    state.userProfile.monthlyBudget = parseInt(document.getElementById("prof-budget").value);
    state.userProfile.targetCalories = parseInt(document.getElementById("prof-calorie").value);
    
    saveToLocalStorage();
    closeProfileModal();
    renderDashboard();
    
    // 紙吹雪
    triggerConfetti("profile");
}

// ==========================================================================
// FUN PLAYFUL EFFECTS (CONFETTI)
// ==========================================================================

function triggerConfetti(type) {
    if (!window.confetti) return;

    if (type === "badge") {
        // 豪華なクラッカー
        const duration = 2 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#10b981', '#f97316', '#facc15']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#10b981', '#f97316', '#facc15']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    } else if (type === "cook") {
        // お料理完成の喜び
        confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#10b981', '#ffffff', '#f97316']
        });
    } else {
        // 通常の完了
        confetti({
            particleCount: 40,
            angle: 90,
            spread: 45,
            origin: { y: 0.8 },
            colors: ['#10b981', '#facc15']
        });
    }
}

// ==========================================================================
// DEMO DATA LOADER (お試しロード)
// ==========================================================================
function loadDemoData() {
    state.ledgerHistory = [
        { id: "d1", date: "2026-05-25", title: "(例) もやしと豆腐のチャンプルー", store: "スーパーウルトラ", cost: 150 },
        { id: "d2", date: "2026-05-26", title: "(例) しっとりよだれ鶏", store: "スーパーウルトラ", cost: 220 },
        { id: "d3", date: "2026-05-26", title: "(例) コンビニパンとお茶", store: "ミニマート", cost: 350 },
        { id: "d4", date: "2026-05-27", title: "(例) 外食：大学食堂ラーメン", store: "その他", cost: 480 }
    ];
    state.fridgeInventory = [
        { id: "df1", name: "たまご (例)", category: "egg-milk" },
        { id: "df2", name: "もやし (例)", category: "vegetable" },
        { id: "df3", name: "鶏むね肉 (例)", category: "meat" }
    ];
    state.stats.totalSaved = 1200;
    
    saveToLocalStorage();
    
    // 各種画面の再描画
    renderDashboard();
    renderFridgeItems();
    renderFridgeOptions();
    
    // ダッシュボードへ自動遷移
    switchTab("dashboard");
    
    // お祝いエフェクト（クラッカー）
    triggerConfetti("badge");
    
    alert("デモ用データをロードしました！「(例)」と書かれたデータが入ることで、ダッシュボードの予算メーターや家計簿履歴、需要分析グラフの動きをすぐに確認できます。0に戻したい場合は家計簿画面から『履歴の初期化』をしてください。");
}

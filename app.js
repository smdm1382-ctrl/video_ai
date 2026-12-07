class StudioFilmAI {
    constructor() {
        this.wardrobe = JSON.parse(localStorage.getItem('wardrobe')) || [
            { desc: "لباس رسمی مشکی", details: "high-end silk, formal" },
            { desc: "لباس راحتی خانگی", details: "cotton, soft texture" }
        ];
        this.init();
    }

    init() {
        this.updateWardrobeUI();
        this.setupEventListeners();
        console.log("Studio Film AI V35 Initialized...");
    }

    setupEventListeners() {
        document.getElementById('modesty-toggle').addEventListener('change', (e) => {
            document.getElementById('modesty-status').innerText = e.target.checked ? "محجبه" : "بدون حجاب";
        });
    }

    updateWardrobeUI() {
        const select = document.getElementById('clothing-select');
        select.innerHTML = '<option value="">انتخاب لباس...</option>';
        this.wardrobe.forEach((item, index) => {
            let opt = document.createElement('option');
            opt.value = index;
            opt.innerText = item.desc;
            select.appendChild(opt);
        });
    }

    addClothing() {
        const desc = document.getElementById('new-clothing-desc').value;
        if (!desc) return alert("لطفاً توصیف لباس را بنویسید");

        this.wardrobe.push({ desc: desc, details: "custom detailed texture" });
        localStorage.setItem('wardrobe', JSON.stringify(this.wardrobe));
        this.updateWardrobeUI();
        document.getElementById('new-clothing-desc').value = "";
        alert("لباس به کمد اضافه شد!");
    }

    async generate() {
        const prompt = document.getElementById('prompt-input').value;
        const isModest = document.getElementById('modesty-toggle').checked;
        const clothingIdx = document.getElementById('clothing-select').value;
        const log = document.getElementById('status-log');

        if (!prompt) return alert("لطفاً دستور (Prompt) را بنویسید");

        log.innerText = "🔄 در حال تحلیل دستور فارسی و ترکیب با استایل...";

        // منطق ترکیب هوشمند (Smart Merging)
        let finalPrompt = prompt;
        if (isModest) finalPrompt += ", wearing modest clothing, hijab, full coverage";
        if (clothingIdx !== "") {
            const cloth = this.wardrobe[clothingIdx];
            finalPrompt += `, wearing ${cloth.desc} (${cloth.details})`;
        }

        console.log("Final Technical Prompt for Engine:", finalPrompt);

        // شبیه‌سازی رندرینگ سینمایی
        setTimeout(() => {
            log.innerHTML = `<span style="color: #d4af37;">✅ رندرینگ با موفقیت انجام شد!</span><br>
                            <small>Prompt Sent: ${finalPrompt.substring(0, 50)}...</small>`;
            alert("ویدئو با کیفیت سینمایی آماده شد! (در نسخه واقعی، خروجی اینجا نمایش داده می‌شود)");
        }, 3000);
    }
}

const app = new StudioFilmAI();

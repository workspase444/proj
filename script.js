/**
 * تطبيق حساب المعدل (بكالوريا، جامعة، مخصص)
 * تم تطويره باستخدام HTML, CSS, JS فقط
 */

// بيانات شعب البكالوريا الجزائرية ومعاملاتها الرسمية
const bacBranches = {
    science: [
        { name: "علوم الطبيعة والحياة", coeff: 6 },
        { name: "العلوم الفيزيائية", coeff: 5 },
        { name: "الرياضيات", coeff: 5 },
        { name: "اللغة العربية وآدابها", coeff: 3 },
        { name: "اللغة الفرنسية", coeff: 2 },
        { name: "اللغة الإنجليزية", coeff: 2 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "التاريخ والجغرافيا", coeff: 2 },
        { name: "الفلسفة", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ],
    math: [
        { name: "الرياضيات", coeff: 7 },
        { name: "العلوم الفيزيائية", coeff: 6 },
        { name: "علوم الطبيعة والحياة", coeff: 2 },
        { name: "اللغة العربية وآدابها", coeff: 3 },
        { name: "اللغة الفرنسية", coeff: 2 },
        { name: "اللغة الإنجليزية", coeff: 2 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "التاريخ والجغرافيا", coeff: 2 },
        { name: "الفلسفة", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ],
    tech: [
        { name: "التكنولوجيا", coeff: 6 },
        { name: "الرياضيات", coeff: 6 },
        { name: "العلوم الفيزيائية", coeff: 6 },
        { name: "اللغة العربية وآدابها", coeff: 3 },
        { name: "اللغة الفرنسية", coeff: 2 },
        { name: "اللغة الإنجليزية", coeff: 2 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "التاريخ والجغرافيا", coeff: 2 },
        { name: "الفلسفة", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ],
    management: [
        { name: "التسيير المحاسبي والمالي", coeff: 6 },
        { name: "الرياضيات", coeff: 5 },
        { name: "الاقتصاد والمناجمنت", coeff: 5 },
        { name: "القانون", coeff: 2 },
        { name: "اللغة العربية وآدابها", coeff: 3 },
        { name: "اللغة الفرنسية", coeff: 2 },
        { name: "اللغة الإنجليزية", coeff: 2 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "التاريخ والجغرافيا", coeff: 4 },
        { name: "الفلسفة", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ],
    literature: [
        { name: "الفلسفة", coeff: 6 },
        { name: "اللغة العربية وآدابها", coeff: 6 },
        { name: "التاريخ والجغرافيا", coeff: 4 },
        { name: "اللغة الفرنسية", coeff: 3 },
        { name: "اللغة الإنجليزية", coeff: 3 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "الرياضيات", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ],
    languages: [
        { name: "اللغة الأجنبية الثالثة", coeff: 5 },
        { name: "اللغة العربية وآدابها", coeff: 5 },
        { name: "اللغة الفرنسية", coeff: 4 },
        { name: "اللغة الإنجليزية", coeff: 4 },
        { name: "التاريخ والجغرافيا", coeff: 2 },
        { name: "الفلسفة", coeff: 2 },
        { name: "العلوم الإسلامية", coeff: 2 },
        { name: "الرياضيات", coeff: 2 },
        { name: "التربية البدنية", coeff: 1 }
    ]
};

/**
 * وظيفة التنقل بين الواجهات المختلفة
 * @param {string} viewId - معرف الواجهة المراد عرضها
 */
function showView(viewId) {
    // إخفاء جميع الواجهات
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    // عرض الواجهة المطلوبة
    document.getElementById(viewId).classList.add('active');

    // التمرير لأعلى الصفحة عند تغيير الواجهة
    window.scrollTo(0, 0);
}

// --- منطق حساب معدل البكالوريا ---

/**
 * تحميل المواد والمعاملات بناءً على الشعبة المختارة
 */
function loadBacSubjects() {
    const branch = document.getElementById('bac-branch').value;
    const container = document.getElementById('bac-subjects-container');
    container.innerHTML = ''; // مسح المواد السابقة

    if (bacBranches[branch]) {
        bacBranches[branch].forEach((subject) => {
            const row = document.createElement('div');
            row.className = 'bac-subject-row';
            row.innerHTML = `
                <span>${subject.name}</span>
                <span class="coeff">المعامل: ${subject.coeff}</span>
                <input type="number" step="0.01" min="0" max="20" placeholder="النقطة (مثلاً: 14.5)" class="bac-grade" data-coeff="${subject.coeff}">
            `;
            container.appendChild(row);
        });

        // إظهار أزرار الحساب والتعيين
        document.getElementById('calc-bac-btn').classList.remove('hidden');
        document.getElementById('reset-bac-btn').classList.remove('hidden');
        // إخفاء النتيجة السابقة إن وجدت
        document.getElementById('bac-result-container').classList.add('hidden');
    }
}

/**
 * حساب المعدل النهائي للبكالوريا
 */
function calculateBac() {
    const grades = document.querySelectorAll('.bac-grade');
    let totalPoints = 0;
    let totalCoeffs = 0;
    let isValid = true;

    grades.forEach(input => {
        const val = parseFloat(input.value);
        const coeff = parseFloat(input.dataset.coeff);

        // التحقق من صحة المدخلات
        if (input.value === "" || isNaN(val) || val < 0 || val > 20) {
            input.style.border = '1px solid var(--error-color)';
            isValid = false;
        } else {
            input.style.border = '1px solid var(--border-color)';
            totalPoints += val * coeff;
            totalCoeffs += coeff;
        }
    });

    if (!isValid) {
        alert("يرجى التأكد من إدخال جميع النقاط بشكل صحيح (بين 0 و 20)");
        return;
    }

    // حساب المعدل وعرضه
    const average = totalPoints / totalCoeffs;
    document.getElementById('bac-result-value').textContent = average.toFixed(2);
    document.getElementById('bac-result-container').classList.remove('hidden');
}

/**
 * إعادة تعيين حقول البكالوريا
 */
function resetBac() {
    document.querySelectorAll('.bac-grade').forEach(input => {
        input.value = '';
        input.style.border = '1px solid var(--border-color)';
    });
    document.getElementById('bac-result-container').classList.add('hidden');
}

// --- منطق حساب معدل الجامعة والمخصص (نظام مرن) ---

/**
 * إضافة سطر جديد لمادة (اسم، نقطة، معامل)
 * @param {string} containerId - معرف الحاوية التي سيضاف إليها السطر
 */
function addRow(containerId) {
    const container = document.getElementById(containerId);
    const row = document.createElement('div');
    row.className = 'subject-row';
    row.innerHTML = `
        <input type="text" placeholder="اسم المادة" class="sub-name">
        <input type="number" step="0.01" min="0" max="20" placeholder="النقطة" class="sub-grade">
        <input type="number" step="1" min="1" placeholder="المعامل" class="sub-coeff">
        <button class="btn-remove" title="حذف المادة" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(row);
}

// دوال مساعدة لإضافة سطور في واجهات محددة
function addUniRow() { addRow('uni-subjects-list'); }
function addCustomRow() { addRow('custom-subjects-list'); }

/**
 * دالة عامة لحساب المعدل من مجموعة من السطور
 */
function calculateGeneral(containerId, resultValueId, resultContainerId) {
    const container = document.getElementById(containerId);
    const rows = container.querySelectorAll('.subject-row');
    let totalPoints = 0;
    let totalCoeffs = 0;
    let isValid = true;

    if (rows.length === 0) {
        alert("يرجى إضافة مادة واحدة على الأقل");
        return;
    }

    rows.forEach(row => {
        const gradeInput = row.querySelector('.sub-grade');
        const coeffInput = row.querySelector('.sub-coeff');
        const grade = parseFloat(gradeInput.value);
        const coeff = parseFloat(coeffInput.value);

        // التحقق من النقطة والمعامل
        let rowValid = true;
        if (gradeInput.value === "" || isNaN(grade) || grade < 0 || grade > 20) {
            gradeInput.style.border = '1px solid var(--error-color)';
            rowValid = false;
        } else {
            gradeInput.style.border = '1px solid var(--border-color)';
        }

        if (coeffInput.value === "" || isNaN(coeff) || coeff <= 0) {
            coeffInput.style.border = '1px solid var(--error-color)';
            rowValid = false;
        } else {
            coeffInput.style.border = '1px solid var(--border-color)';
        }

        if (!rowValid) {
            isValid = false;
        } else {
            totalPoints += grade * coeff;
            totalCoeffs += coeff;
        }
    });

    if (!isValid) {
        alert("يرجى التأكد من ملء جميع الحقول بشكل صحيح (النقاط بين 0-20، المعامل أكبر من 0)");
        return;
    }

    const average = totalPoints / totalCoeffs;
    document.getElementById(resultValueId).textContent = average.toFixed(2);
    document.getElementById(resultContainerId).classList.remove('hidden');
}

// استدعاء الحساب للجامعة والمخصص
function calculateUni() {
    calculateGeneral('uni-subjects-list', 'uni-result-value', 'uni-result-container');
}

function calculateCustom() {
    calculateGeneral('custom-subjects-list', 'custom-result-value', 'custom-result-container');
}

/**
 * إعادة تعيين الواجهة المرنة (مسح السطور وإضافة سطر فارغ)
 */
function resetGeneral(containerId, resultContainerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    addRow(containerId);
    document.getElementById(resultContainerId).classList.add('hidden');
}

function resetUni() { resetGeneral('uni-subjects-list', 'uni-result-container'); }
function resetCustom() { resetGeneral('custom-subjects-list', 'custom-result-container'); }

// تهيئة السطر الأول عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    addUniRow();
    addCustomRow();
});

// --- منطق الأدوات الرياضية ---

/**
 * دالة مساعدة لحساب القاسم المشترك الأكبر
 */
const getGCD = (x, y) => (!y ? x : getGCD(y, x % y));

/**
 * دالة مساعدة لعرض النتائج
 */
function displayMathResult(elementId, message, isError = false) {
    const el = document.getElementById(elementId);
    el.textContent = message;
    el.classList.remove('hidden', 'error');
    if (isError) el.classList.add('error');
}

/**
 * 1. حساب القاسم المشترك الأكبر (GCD) باستخدام خوارزمية إقليدس
 */
function calcGCD() {
    let a = Math.abs(parseInt(document.getElementById('gcd-a').value));
    let b = Math.abs(parseInt(document.getElementById('gcd-b').value));

    if (isNaN(a) || isNaN(b)) {
        displayMathResult('gcd-result', "يرجى إدخال أرقام صحيحة", true);
        return;
    }

    const result = getGCD(a, b);
    displayMathResult('gcd-result', `القاسم المشترك الأكبر هو: ${result}`);
}

/**
 * 2. حساب المضاعف المشترك الأصغر (LCM)
 */
function calcLCM() {
    let a = Math.abs(parseInt(document.getElementById('lcm-a').value));
    let b = Math.abs(parseInt(document.getElementById('lcm-b').value));

    if (isNaN(a) || isNaN(b)) {
        displayMathResult('lcm-result', "يرجى إدخال أرقام صحيحة", true);
        return;
    }

    if (a === 0 || b === 0) {
        displayMathResult('lcm-result', `المضاعف المشترك الأصغر هو: 0`);
        return;
    }

    const result = Math.abs(a * b) / getGCD(a, b);
    displayMathResult('lcm-result', `المضاعف المشترك الأصغر هو: ${result}`);
}

/**
 * 3. حل معادلة خطية (ax + b = c)
 */
function solveLinear() {
    const a = parseFloat(document.getElementById('linear-a').value);
    const b = parseFloat(document.getElementById('linear-b').value);
    const c = parseFloat(document.getElementById('linear-c').value);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        displayMathResult('linear-result', "يرجى إدخال قيم صالحة لـ a و b و c", true);
        return;
    }

    if (a === 0) {
        if (b === c) {
            displayMathResult('linear-result', "عدد لا نهائي من الحلول (0=0)", true);
        } else {
            displayMathResult('linear-result', "لا يوجد حل (a لا يمكن أن تكون 0)", true);
        }
        return;
    }

    const x = (c - b) / a;
    displayMathResult('linear-result', `قيمة x هي: ${x}`);
}

/**
 * 4. التحقق من العدد الأولي
 */
function checkPrime() {
    const n = parseInt(document.getElementById('prime-n').value);

    if (isNaN(n)) {
        displayMathResult('prime-result', "يرجى إدخال رقم صحيح", true);
        return;
    }

    if (n < 2) {
        displayMathResult('prime-result', `${n} ليس عدداً أولياً`);
        return;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            displayMathResult('prime-result', `${n} ليس عدداً أولياً (يقبل القسمة على ${i})`);
            return;
        }
    }
    displayMathResult('prime-result', `${n} هو عدد أولي ✅`);
}

/**
 * 5. تحليل العدد إلى عوامله الأولية
 */
function factorize() {
    let n = parseInt(document.getElementById('factor-n').value);
    const limit = 1000000;

    if (isNaN(n) || n <= 1) {
        displayMathResult('factor-result', "يرجى إدخال رقم صحيح أكبر من 1", true);
        return;
    }

    if (n > limit) {
        displayMathResult('factor-result', `عذراً، الحد الأقصى هو ${limit.toLocaleString()}`, true);
        return;
    }

    const originalN = n;
    let factors = [];
    let d = 2;
    while (n > 1) {
        while (n % d === 0) {
            factors.push(d);
            n /= d;
        }
        d++;
        if (d * d > n) {
            if (n > 1) factors.push(n);
            break;
        }
    }

    displayMathResult('factor-result', `${originalN} = ${factors.join(' × ')}`);
}

/**
 * 6. تبسيط الكسور
 */
function simplifyFraction() {
    let num = parseInt(document.getElementById('frac-num').value);
    let den = parseInt(document.getElementById('frac-den').value);

    if (isNaN(num) || isNaN(den)) {
        displayMathResult('frac-result', "يرجى إدخال البسط والمقام", true);
        return;
    }

    if (den === 0) {
        displayMathResult('frac-result', "المقام لا يمكن أن يكون صفراً", true);
        return;
    }

    const common = Math.abs(getGCD(num, den));

    const sNum = num / common;
    const sDen = den / common;

    if (sDen === 1) {
        displayMathResult('frac-result', `الكسر المبسط هو: ${sNum}`);
    } else {
        displayMathResult('frac-result', `الكسر المبسط هو: ${sNum} / ${sDen}`);
    }
}

/**
 * 7. حل المعادلة التربيعية (ax² + bx + c = 0)
 */
function solveQuadratic() {
    const a = parseFloat(document.getElementById('quad-a').value);
    const b = parseFloat(document.getElementById('quad-b').value);
    const c = parseFloat(document.getElementById('quad-c').value);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        displayMathResult('quad-result', "يرجى إدخال قيم صالحة لـ a و b و c", true);
        return;
    }

    if (a === 0) {
        // تتحول لمعادلة خطية bx + c = 0 => x = -c/b
        if (b !== 0) {
            const x = -c / b;
            displayMathResult('quad-result', `بما أن a=0، فهي معادلة خطية وحلها: x = ${x.toFixed(2)}`);
        } else {
            displayMathResult('quad-result', "ليست معادلة (a و b يساويان 0)", true);
        }
        return;
    }

    const discriminant = b * b - 4 * a * c;

    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        displayMathResult('quad-result', `يوجد حلان حقيقيان: x1 = ${x1.toFixed(2)} ، x2 = ${x2.toFixed(2)}`);
    } else if (discriminant === 0) {
        const x = -b / (2 * a);
        displayMathResult('quad-result', `يوجد حل حقيقي واحد مكرر: x = ${x.toFixed(2)}`);
    } else {
        displayMathResult('quad-result', "لا توجد حلول حقيقية (المميز سالب)", true);
    }
}

// --- منطق نظام التحويلات ---

/**
 * تحميل أداة التحويل بناءً على الاختيار من القائمة
 */
function loadConversionTool() {
    const type = document.getElementById('conversion-type').value;
    const container = document.getElementById('conversion-tool-container');

    let html = '';

    switch(type) {
        case 'length':
            html = renderSimpleConversion('تحويل الأطوال', 'أدخل الطول بالمتر (m)', 'length');
            break;
        case 'mass':
            html = renderSimpleConversion('تحويل الكتلة', 'أدخل الكتلة بالكيلوجرام (kg)', 'mass');
            break;
        case 'area':
            html = renderSimpleConversion('تحويل المساحة', 'أدخل المساحة بالمتر المربع (m²)', 'area');
            break;
        case 'volume':
            html = renderSimpleConversion('تحويل الحجم', 'أدخل الحجم بالمتر المكعب (m³)', 'volume');
            break;
        case 'temp':
            html = renderSimpleConversion('تحويل درجة الحرارة', 'أدخل الدرجة بالسيليزيوس (°C)', 'temp');
            break;
        case 'time':
            html = renderSimpleConversion('تحويل الوقت', 'أدخل الوقت بالثواني (s)', 'time');
            break;
        case 'angle':
            html = renderSimpleConversion('تحويل الزوايا', 'أدخل الزاوية بالدرجات (deg)', 'angle');
            break;
        case 'numbers':
            html = `
                <div class="conversion-tool-card">
                    <h3>🔢 تحويل أنظمة الأعداد</h3>
                    <div class="form-group">
                        <label>اختر نظام المدخلات:</label>
                        <select id="num-input-type">
                            <option value="10">Decimal (عشري)</option>
                            <option value="2">Binary (ثنائي)</option>
                            <option value="16">Hexadecimal (ستة عشري)</option>
                            <option value="8">Octal (ثماني)</option>
                        </select>
                    </div>
                    <div class="math-inputs">
                        <input type="text" id="num-value" placeholder="أدخل القيمة هنا">
                    </div>
                    <button class="btn-primary" onclick="convertUnits('numbers')">Convert</button>
                    <div id="conversion-results" class="unit-results-grid hidden"></div>
                </div>
            `;
            break;
    }

    container.innerHTML = html;
}

/**
 * دالة مساعدة لإنشاء واجهة التحويل البسيطة
 */
function renderSimpleConversion(title, placeholder, type) {
    return `
        <div class="conversion-tool-card">
            <h3>${title}</h3>
            <div class="math-inputs">
                <input type="number" id="conv-input" placeholder="${placeholder}">
            </div>
            <button class="btn-primary" onclick="convertUnits('${type}')">Convert</button>
            <div id="conversion-results" class="unit-results-grid hidden"></div>
        </div>
    `;
}

/**
 * تنفيذ عملية التحويل وعرض النتائج
 */
function convertUnits(type) {
    const resultsContainer = document.getElementById('conversion-results');
    let results = [];

    if (type === 'numbers') {
        const val = document.getElementById('num-value').value.trim();
        const base = parseInt(document.getElementById('num-input-type').value);

        if (val === "") {
            alert("يرجى إدخال قيمة");
            return;
        }

        try {
            let decimalVal;
            if (base === 10) {
                decimalVal = parseInt(val, 10);
            } else if (base === 2) {
                if (!/^[01]+$/.test(val)) throw "خطأ";
                decimalVal = parseInt(val, 2);
            } else if (base === 16) {
                if (!/^[0-9A-Fa-f]+$/.test(val)) throw "خطأ";
                decimalVal = parseInt(val, 16);
            } else if (base === 8) {
                if (!/^[0-7]+$/.test(val)) throw "خطأ";
                decimalVal = parseInt(val, 8);
            }

            if (isNaN(decimalVal)) throw "خطأ";

            results = [
                { label: 'Decimal (عشري)', value: decimalVal.toString(10) },
                { label: 'Binary (ثنائي)', value: decimalVal.toString(2) },
                { label: 'Hexadecimal (ستة عشري)', value: decimalVal.toString(16).toUpperCase() },
                { label: 'Octal (ثماني)', value: decimalVal.toString(8) }
            ];
        } catch (e) {
            alert("القيمة المدخلة غير صحيحة للنظام المختار");
            return;
        }
    } else {
        const inputVal = parseFloat(document.getElementById('conv-input').value);
        if (isNaN(inputVal)) {
            alert("يرجى إدخال رقم صحيح");
            return;
        }

        switch(type) {
            case 'length':
                // Base unit: meters
                results = [
                    { label: 'Millimeter (mm)', value: (inputVal * 1000).toFixed(4) },
                    { label: 'Centimeter (cm)', value: (inputVal * 100).toFixed(4) },
                    { label: 'Meter (m)', value: inputVal.toFixed(4) },
                    { label: 'Kilometer (km)', value: (inputVal / 1000).toFixed(6) }
                ];
                break;
            case 'mass':
                // Base unit: kg
                results = [
                    { label: 'Milligram (mg)', value: (inputVal * 1000000).toFixed(2) },
                    { label: 'Gram (g)', value: (inputVal * 1000).toFixed(2) },
                    { label: 'Kilogram (kg)', value: inputVal.toFixed(2) },
                    { label: 'Ton (t)', value: (inputVal / 1000).toFixed(6) }
                ];
                break;
            case 'area':
                // Base unit: m²
                results = [
                    { label: 'cm²', value: (inputVal * 10000).toFixed(2) },
                    { label: 'm²', value: inputVal.toFixed(2) },
                    { label: 'km²', value: (inputVal / 1000000).toFixed(8) }
                ];
                break;
            case 'volume':
                // Base unit: m³
                results = [
                    { label: 'cm³', value: (inputVal * 1000000).toFixed(2) },
                    { label: 'm³', value: inputVal.toFixed(4) },
                    { label: 'Liter (L)', value: (inputVal * 1000).toFixed(2) }
                ];
                break;
            case 'temp':
                // Base unit: Celsius
                results = [
                    { label: 'Celsius (°C)', value: inputVal.toFixed(2) },
                    { label: 'Fahrenheit (°F)', value: ((inputVal * 9/5) + 32).toFixed(2) },
                    { label: 'Kelvin (K)', value: (inputVal + 273.15).toFixed(2) }
                ];
                break;
            case 'time':
                // Base unit: seconds
                results = [
                    { label: 'Seconds (ثواني)', value: inputVal.toFixed(2) },
                    { label: 'Minutes (دقائق)', value: (inputVal / 60).toFixed(4) },
                    { label: 'Hours (ساعات)', value: (inputVal / 3600).toFixed(4) }
                ];
                break;
            case 'angle':
                // Base unit: degrees
                results = [
                    { label: 'Degrees (درجة)', value: inputVal.toFixed(4) },
                    { label: 'Radians (راديان)', value: (inputVal * Math.PI / 180).toFixed(6) }
                ];
                break;
        }
    }

    // عرض النتائج
    resultsContainer.innerHTML = results.map(res => `
        <div class="result-item">
            <span class="unit-label">${res.label}</span>
            <span class="unit-value">${res.value}</span>
        </div>
    `).join('');
    resultsContainer.classList.remove('hidden');
}

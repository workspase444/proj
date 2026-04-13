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

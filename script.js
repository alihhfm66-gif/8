// --- الكود الأصلي والمحدث ---

const elementDataMap = new Map();

// خريطة بالاستثناءات الشائعة للتوزيع الإلكتروني
const exceptions = {
    24: { '4s': 1, '3d': 5 },  // Cr
    29: { '4s': 1, '3d': 10 }, // Cu
    42: { '5s': 1, '4d': 5 },  // Mo
    46: { '5s': 0, '4d': 10 }, // Pd
    47: { '5s': 1, '4d': 10 }, // Ag
    79: { '6s': 1, '5d': 10 }, // Au
};

// دالة لإنشاء التمثيل النقطي (لويس)
// دالة لإنشاء التمثيل النقطي (لويس) - النسخة المصححة
// دالة لإنشاء التمثيل النقطي (لويس) - نسخة معدلة لموضع النقطة الثانية
function generateLewisDotHTML(symbol, valenceElectrons) {
    if (valenceElectrons < 0 || valenceElectrons > 8) return '';

    let dotsHTML = `<div class="lewis-dot-container"><span class="lewis-symbol">${symbol}</span>`;

    // تم تعديل ترتيب السطر الثاني والثالث لتلبية الطلب
    // 1. أعلى -> 2. أسفل -> 3. يمين -> 4. يسار
    if (valenceElectrons >= 1) dotsHTML += `<span class="dot dot-top-1"></span>`;
    if (valenceElectrons >= 2) dotsHTML += `<span class="dot dot-bottom-1"></span>`; // النقطة الثانية الآن في الأسفل
    if (valenceElectrons >= 3) dotsHTML += `<span class="dot dot-right-1"></span>`; // النقطة الثالثة الآن في اليمين
    if (valenceElectrons >= 4) dotsHTML += `<span class="dot dot-left-1"></span>`;
    
    // تم تعديل ترتيب الازدواج ليتوافق مع الترتيب الجديد
    if (valenceElectrons >= 5) dotsHTML += `<span class="dot dot-top-2"></span>`;
    if (valenceElectrons >= 6) dotsHTML += `<span class="dot dot-bottom-2"></span>`; // النقطة السادسة الآن في الأسفل
    if (valenceElectrons >= 7) dotsHTML += `<span class="dot dot-right-2"></span>`; // النقطة السابعة الآن في اليمين
    if (valenceElectrons >= 8) dotsHTML += `<span class="dot dot-left-2"></span>`;

    dotsHTML += '</div>';
    return dotsHTML;


    // توزيع النقاط فرادى أولاً ثم بشكل مزدوج
    for (let i = 0; i < valenceElectrons; i++) {
        dots.push(positions[i % 4]);
    }

    const dotCounts = dots.reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
    }, {});

    for (const pos in dotCounts) {
        if (dotCounts[pos] === 1) {
            dotsHTML += `<span class="dot dot-${pos}-1"></span>`;
        } else if (dotCounts[pos] === 2) {
            dotsHTML += `<span class="dot dot-${pos}-2"></span>`;
            dotsHTML += `<span class="dot dot-${pos === 'top' || pos === 'bottom' ? 'bottom' : 'right'}-2"></span>`;
             if (pos === 'top') dotsHTML += '<span class="dot dot-top-2"></span><span class="dot dot-bottom-2" style="top:0;left:65%"></span>';
             if (pos === 'bottom') dotsHTML += '<span class="dot dot-bottom-2"></span><span class="dot dot-top-2" style="bottom:0;left:35%"></span>';
             if (pos === 'left') dotsHTML += '<span class="dot dot-left-2"></span><span class="dot dot-right-2" style="left:0;top:65%"></span>';
             if (pos === 'right') dotsHTML += '<span class="dot dot-right-2"></span><span class="dot dot-left-2" style="right:0;top:35%"></span>';
        }
    }
    
    // طريقة مبسطة لتوزيع النقاط
    if(valenceElectrons >= 1) dotsHTML += `<span class="dot dot-top-1"></span>`;
    if(valenceElectrons >= 2) dotsHTML += `<span class="dot dot-bottom-1"></span>`;
    if(valenceElectrons >= 3) dotsHTML += `<span class="dot dot-left-1"></span>`;
    if(valenceElectrons >= 4) dotsHTML += `<span class="dot dot-right-1"></span>`;
    if(valenceElectrons >= 5) dotsHTML += `<span class="dot dot-top-2"></span>`;
    if(valenceElectrons >= 6) dotsHTML += `<span class="dot dot-bottom-2"></span>`;
    if(valenceElectrons >= 7) dotsHTML += `<span class="dot dot-left-2"></span>`;
    if(valenceElectrons >= 8) dotsHTML += `<span class="dot dot-right-2"></span>`;


    dotsHTML += '</div>';
    return dotsHTML;
}

// الدالة الرئيسية المحدثة
function generateAllConfigurations(atomicNumber, symbol) {
    const orbitals = [
        { name: '1s', capacity: 2, boxes: 1 }, { name: '2s', capacity: 2, boxes: 1 },
        { name: '2p', capacity: 6, boxes: 3 }, { name: '3s', capacity: 2, boxes: 1 },
        { name: '3p', capacity: 6, boxes: 3 }, { name: '4s', capacity: 2, boxes: 1 },
        { name: '3d', capacity: 10, boxes: 5 }, { name: '4p', capacity: 6, boxes: 3 },
        { name: '5s', capacity: 2, boxes: 1 }, { name: '4d', capacity: 10, boxes: 5 },
        { name: '5p', capacity: 6, boxes: 3 }, { name: '6s', capacity: 2, boxes: 1 },
        { name: '4f', capacity: 14, boxes: 7 }, { name: '5d', capacity: 10, boxes: 5 },
        { name: '6p', capacity: 6, boxes: 3 }, { name: '7s', capacity: 2, boxes: 1 },
        { name: '5f', capacity: 14, boxes: 7 }, { name: '6d', capacity: 10, boxes: 5 },
        { name: '7p', capacity: 6, boxes: 3 }
    ];
    const nobleGases = [
        { num: 86, sym: 'Rn', level: 6 }, { num: 54, sym: 'Xe', level: 5 },
        { num: 36, sym: 'Kr', level: 4 }, { num: 18, sym: 'Ar', level: 3 },
        { num: 10, sym: 'Ne', level: 2 }, { num: 2, sym: 'He', level: 1 }
    ];

    if (isNaN(atomicNumber) || atomicNumber < 1 || atomicNumber > 118) return null;

    let remaining = atomicNumber;
    let filledOrbitals = [];
    let isException = false;

    // 1. التوزيع المبدئي حسب قاعدة Aufbau
    for (const o of orbitals) {
        if (remaining > 0) {
            let electrons = Math.min(remaining, o.capacity);
            filledOrbitals.push({ name: o.name, electrons: electrons, boxes: o.boxes });
            remaining -= electrons;
        } else break;
    }
    
    // 2. تطبيق الاستثناءات
    const exceptionRule = exceptions[atomicNumber];
    if (exceptionRule) {
        isException = true;
        for (const orbitalName in exceptionRule) {
            const orbitalToChange = filledOrbitals.find(o => o.name === orbitalName);
            if (orbitalToChange) {
                orbitalToChange.electrons = exceptionRule[orbitalName];
            }
        }
    }

    // 3. بناء السلاسل النصية والمخططات من البيانات المحدثة
    let fullConfigStr = '';
    filledOrbitals.forEach(o => {
        if (o.electrons > 0) fullConfigStr += `${o.name}<sup>${o.electrons}</sup> `;
    });

    let boxDiagramStr = '<div class="diagram-container">';
    for (const filled of filledOrbitals) {
         if (filled.electrons === 0) continue;
        boxDiagramStr += `<div class="orbital-row"><span class="orbital-label">${filled.name}</span>`;
        let electronsToDistribute = filled.electrons;
        let boxFills = Array(filled.boxes).fill(0);
        for (let i = 0; i < filled.boxes && electronsToDistribute > 0; i++) { boxFills[i]++; electronsToDistribute--; }
        for (let i = 0; i < filled.boxes && electronsToDistribute > 0; i++) { boxFills[i]++; electronsToDistribute--; }
        for (const fill of boxFills) {
            let content = '&nbsp;';
            if (fill === 1) content = '↑';
            if (fill === 2) content = '↑↓';
            boxDiagramStr += `<div class="orbital-box">${content}</div>`;
        }
        boxDiagramStr += '</div>';
    }
    boxDiagramStr += '</div>';

    let nobleGasConfigStr = '';
    const nobleGas = nobleGases.find(g => atomicNumber > g.num);
    if (nobleGas) {
        nobleGasConfigStr = `[${nobleGas.sym}] `;
        let electronsAfterGas = atomicNumber - nobleGas.num;
        let tempConfig = '';
        const relevantOrbitals = filledOrbitals.filter(o => parseInt(o.name[0]) > nobleGas.level || (o.name.includes('d') && parseInt(o.name[0]) === nobleGas.level -1) || (o.name.includes('f') && parseInt(o.name[0]) === nobleGas.level -2) );
        relevantOrbitals.forEach(o => {
            if (o.electrons > 0) tempConfig += `${o.name}<sup>${o.electrons}</sup> `;
        });
        nobleGasConfigStr += tempConfig;
    } else {
        nobleGasConfigStr = fullConfigStr;
    }
    
    // 4. حساب إلكترونات التكافؤ
    let maxN = 0;
    filledOrbitals.forEach(o => {
        const n = parseInt(o.name[0]);
        if (n > maxN) maxN = n;
    });
    let valenceElectrons = 0;
    filledOrbitals.forEach(o => {
        const n = parseInt(o.name[0]);
        if (n === maxN) {
            valenceElectrons += o.electrons;
        }
    });

    // 5. إنشاء التمثيل النقطي
    const lewisDotHTML = generateLewisDotHTML(symbol, valenceElectrons);

    return {
        full: fullConfigStr.trim(),
        noble: nobleGasConfigStr.trim(),
        box: boxDiagramStr,
        valence: valenceElectrons,
        lewis: lewisDotHTML,
        isException: isException
    };
}

// دالة العرض الرئيسية (محدثة)
function displayResults(atomicNumber, symbol) {
    const resultDiv = document.getElementById('result');
    const additionalResultDiv = document.getElementById('additional-result');
    
    const configs = generateAllConfigurations(atomicNumber, symbol);
    if (!configs) {
        resultDiv.textContent = 'الرجاء إدخال عدد ذري صحيح بين 1 و 118.';
        additionalResultDiv.innerHTML = '';
        return;
    }

    resultDiv.innerHTML = `
        <h3>التوزيع الإلكتروني الكامل لـ (${symbol}):</h3>
        <p>${configs.full}</p>
        <h3>توزيع الغاز النبيل (الاختصار):</h3>
        <p>${configs.noble}</p>
        <h3>طريقة المربعات (الأفلاك):</h3>
        ${configs.box}
    `;

    additionalResultDiv.innerHTML = `
        <h3>إلكترونات التكافؤ</h3>
        <p class="valence-electrons-text">${configs.valence}</p>
        <h3>التمثيل النقطي (لويس)</h3>
        ${configs.lewis}
        ${configs.isException ? '<p class="exception-note">ملاحظة: هذا العنصر له توزيع إلكتروني استثنائي لتحقيق المزيد من الاستقرار.</p>' : ''}
    `;
}


function distributeFromInput() {
    const atomicNumberInput = document.getElementById('atomicNumberInput');
    const atomicNumber = parseInt(atomicNumberInput.value);
    const elementInfo = elementDataMap.get(atomicNumber);
    if (elementInfo) {
        displayResults(atomicNumber, elementInfo.symbol);
    } else {
        document.getElementById('result').textContent = 'الرجاء إدخال عدد ذري صحيح بين 1 و 118.';
        document.getElementById('additional-result').innerHTML = '';
    }
}

function findElementFromConfig() {
    // ... (هذه الدالة تبقى كما هي بدون تغيير)
    const configInput = document.getElementById('electronConfigInput');
    const configString = configInput.value.trim();
    const resultDiv = document.getElementById('result');
    const additionalResultDiv = document.getElementById('additional-result');
    additionalResultDiv.innerHTML = ''; // إخفاء النتائج الإضافية عند البحث
    if (!configString) {
        resultDiv.textContent = 'الرجاء إدخال التوزيع الإلكتروني.';
        return;
    }
    const orbitals = configString.replace(/\[.*?\]\s*/, '').split(/\s+/);
    let totalElectrons = 0;
    let parseError = false;
    
    // Check for noble gas shorthand
    const nobleGasMatch = configString.match(/\[(.*?)\]/);
    if(nobleGasMatch && nobleGasMatch[1]){
        const nobleGasSymbol = nobleGasMatch[1];
        const nobleGas = [...elementDataMap.values()].find(e => e.symbol === nobleGasSymbol);
        if(nobleGas) {
             totalElectrons += [...elementDataMap.entries()].find(([key, val]) => val.symbol === nobleGasSymbol)[0];
        } else {
            parseError = true;
        }
    }

    orbitals.forEach(orbital => {
        const match = orbital.match(/\d+$/) || orbital.match(/(\d+)/);
        if (match) {
            totalElectrons += parseInt(match[0], 10);
        } else if (orbital.trim() !== '') {
            // parseError = true;
        }
    });
    if (parseError || totalElectrons === 0) {
        resultDiv.innerHTML = 'تنسيق الإدخال غير صحيح. الرجاء استخدام تنسيق مثل: 1s2 2s2 2p6 أو [Ar] 4s2';
        return;
    }
    const atomicNumber = totalElectrons;
    const elementInfo = elementDataMap.get(atomicNumber);
    if (elementInfo) {
        resultDiv.innerHTML = `<strong>العدد الذري:</strong> ${atomicNumber}<br><strong>العنصر:</strong> ${elementInfo.name} (${elementInfo.symbol})`;
    } else if (atomicNumber > 0) {
        resultDiv.innerHTML = `<strong>العدد الذري:</strong> ${atomicNumber}<br>لا يوجد عنصر يطابق هذا العدد الذري في الجدول.`;
    } else {
        resultDiv.innerHTML = 'تنسيق الإدخال غير صحيح. الرجاء استخدام تنسيق مثل: 1s2 2s2 2p6';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.element');
    const resultDiv = document.getElementById('result');
    const additionalResultDiv = document.getElementById('additional-result');

    elements.forEach(element => {
        const atomicNumberStrForMap = element.getAttribute('data-atomic-number');
        if (atomicNumberStrForMap && !atomicNumberStrForMap.includes('-')) {
            const atomicNum = parseInt(atomicNumberStrForMap);
            const symbol = element.getAttribute('data-symbol');
            const name = element.querySelector('p').textContent;
            elementDataMap.set(atomicNum, { symbol, name });
        }

        element.addEventListener('click', () => {
            const atomicNumberStr = element.getAttribute('data-atomic-number');
            if (atomicNumberStr.includes('-')) {
                resultDiv.innerHTML = `الرجاء اختيار عنصر فردي من سلسلة اللانتانيدات أو الأكتينيدات أدناه.`;
                additionalResultDiv.innerHTML = '';
                return;
            }
            const atomicNumber = parseInt(atomicNumberStr);
            const symbol = element.getAttribute('data-symbol');
            displayResults(atomicNumber, symbol);
        });
    });
});
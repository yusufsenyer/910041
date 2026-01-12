export type Gender = 'male' | 'female';

export interface FindRiskData {
    age: number;
    bmi: number;
    waist: number;
    gender: Gender;
    dailyActivity: boolean; // En az 30 dk
    dailyVegFruit: boolean;
    bpMeds: boolean; // Tansiyon ilacı
    highGlucoseHistory: boolean;
    familyHistory: 'none' | 'second_degree' | 'first_degree';
}

export function calculateFindRiskScore(data: FindRiskData): number {
    let score = 0;

    // 1. Age
    if (data.age >= 45 && data.age <= 54) score += 2;
    else if (data.age >= 55 && data.age <= 64) score += 3;
    else if (data.age > 64) score += 4;

    // 2. BMI
    if (data.bmi >= 25 && data.bmi <= 30) score += 1;
    else if (data.bmi > 30) score += 3;

    // 3. Waist Circumference
    if (data.gender === 'male') {
        if (data.waist >= 94 && data.waist <= 102) score += 3;
        else if (data.waist > 102) score += 4;
    } else {
        // female
        if (data.waist >= 80 && data.waist <= 88) score += 3;
        else if (data.waist > 88) score += 4;
    }

    // 4. Activity (No = 2 points)
    if (!data.dailyActivity) score += 2;

    // 5. Veg/Fruit (No = 1 point)
    if (!data.dailyVegFruit) score += 1;

    // 6. BP Meds
    if (data.bpMeds) score += 2;

    // 7. High Glucose History
    if (data.highGlucoseHistory) score += 5;

    // 8. Family History
    if (data.familyHistory === 'second_degree') score += 3;
    else if (data.familyHistory === 'first_degree') score += 5;

    return score;
}

export function getRiskDescription(score: number): { level: string; color: string; message: string } {
    if (score < 7)
        return { level: "Düşük", color: "text-green-600", message: "Tip 2 diyabet riskiniz düşük (1/100)." };
    if (score < 12)
        return { level: "Hafif Yüksek", color: "text-yellow-600", message: "Risk hafif yüksek (1/25). Önlemlere başlayın." };
    if (score < 15)
        return { level: "Orta", color: "text-orange-500", message: "Risk orta (1/6). Yaşam tarzı değişikliği şart." };
    if (score < 21)
        return { level: "Yüksek", color: "text-red-500", message: "Risk yüksek (1/3). Mutlaka doktora danışın." };

    return { level: "Çok Yüksek", color: "text-red-700", message: "Risk çok yüksek (1/2). Acil müdahale gerekli." };
}

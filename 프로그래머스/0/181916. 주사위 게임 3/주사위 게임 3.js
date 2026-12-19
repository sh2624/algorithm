function solution(a, b, c, d) {
    const sorted = [a, b, c, d].sort((a, b) => a - b);

    // 모두 같을 경우
    if (sorted[0] === sorted[3]) return 1111 * sorted[0];
    
    // 3개가 같을 경우
    else if (sorted[0] === sorted[2]) return (10 * sorted[0] + sorted[3]) ** 2;
    else if (sorted[1] === sorted[3]) return (10 * sorted[3] + sorted[0]) ** 2;
    
    // 2개씩 같을 경우
    else if (sorted[0] === sorted[1] && sorted[2] === sorted[3])
        return (sorted[0] + sorted[2]) * Math.abs(sorted[0] - sorted[2]);
    
    // 2개만 같을 경우
    else if (sorted[0] === sorted[1]) return sorted[2] * sorted[3];
    else if (sorted[1] === sorted[2]) return sorted[0] * sorted[3];
    else if (sorted[2] === sorted[3]) return sorted[0] * sorted[1];

    // 모두 다를 경우
    else return Math.min(a, b, c, d);
}
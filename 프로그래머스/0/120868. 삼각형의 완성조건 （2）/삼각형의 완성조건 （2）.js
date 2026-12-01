function solution(sides) {
    const [a, b] = sides.sort((a, b) => a - b);
    let cnt = 0;
    
    // b가 가장 긴 변인 경우
    for (let i = b - a + 1; i <= b; i++) cnt++;

    // 나머지 한 변이 가장 긴 변인 경우
    for (let i = b + 1; i <= a + b - 1; i++) cnt++;
    
    return cnt;
}
function solution(board, k) {
    let sum = 0;
    for (let j = 0; j < board.length; j++) {
        for (let i = 0; i < board[j].length; i++) {
            if (j + i <= k) sum += board[j][i];
        }
    }
    
    return sum;
}
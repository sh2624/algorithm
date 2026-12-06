function solution(id_pw, db) {
    const [id, pw] = id_pw;
    for (let [db_id, db_pw] of db) {
        if (id === db_id && pw === db_pw) return 'login';
        else if (id === db_id && pw !== db_pw) return 'wrong pw';
    }
    return 'fail';
}
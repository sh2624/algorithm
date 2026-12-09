function solution(chicken) {
    let coupon = chicken, newChicken = 0, newCoupon = 0;
    while (coupon / 10 >= 1) {
        newChicken += Math.floor(coupon / 10);
        coupon = Math.floor(coupon / 10) + coupon % 10;
    }
    
    return newChicken;
}
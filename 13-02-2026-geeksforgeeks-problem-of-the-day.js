//problem link: https://www.geeksforgeeks.org/problems/all-numbers-with-specific-difference3558/1
class Solution {
    calSumOfDigit(n){
        let sum = 0;
        while(n){
            sum += (n%10);
            n = Math.floor(n / 10);
        }
        return sum;
    }
    getCount(n, d) {
        let l = 10, r = 1000000000, res = n - 1;
        while(l <= r){
            let mid = Math.floor((l + r) / 2);
            let sumDigit = this.calSumOfDigit(mid);
            if(mid - sumDigit >= d){
                res = mid;
                r = mid - 1;
            }else{
                l = mid + 1;
            }
        }
        return Math.max(0, n - res + 1);
    }
}

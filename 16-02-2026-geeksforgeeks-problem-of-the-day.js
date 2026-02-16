// problem link: https://www.geeksforgeeks.org/problems/attend-all-meetings/1

class Solution {
    canAttend(arr) {
        arr.sort((a, b) => a[1] - b[1]);
        for(let i = 1; i < arr.length; i++){
            if(arr[i][0] < arr[i - 1][1]){
                return false;
            }
        }
        return true;
    }
}

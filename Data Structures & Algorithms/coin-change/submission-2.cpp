class Solution {
public:

    int solveUsingDp(vector<int>& coins, int amount,vector<int>&ans){
        if(amount==0){
            return 0;
        }
       

        if(ans[amount]!=-1){
            return ans[amount];
        }
         int max=100000;
        for(int i=0;i<coins.size();i++){

            if(amount-coins[i]>=0){
 max=min(max,1+solveUsingDp(coins,amount-coins[i],ans));

            }
        }
       ans[amount]=max;
        return max;
    }
    int coinChange(vector<int>& coins, int amount) {
        vector<int>ans(amount+1,-1);
        int ws=solveUsingDp(coins,amount,ans);
        return (ws==100000)?-1:ws;
    }
};

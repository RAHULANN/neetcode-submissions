class Solution {
public:
    int lenofLIM(vector<int>&nums,int i,int j,vector<vector<int>>&dp){
        if(i==nums.size()){
            return 0;
        }

if(dp[i][j+1]!=-1){
    return dp[i][j+1];
}
        int ans=lenofLIM(nums,i+1,j,dp);

        if(j==-1||nums[j]<nums[i]){
            ans=max(ans,1+lenofLIM(nums,i+1,i,dp));
        }
        dp[i][j+1]=ans;
        return ans;
    }
    int lengthOfLIS(vector<int>& nums) {
        int n=nums.size()+1;
        vector<vector<int>>dp(n+1,vector<int>(n+1,-1));
        return lenofLIM(nums,0,-1,dp);
    }
};

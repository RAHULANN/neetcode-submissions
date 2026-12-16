class Solution {
public:
   void cobination(vector<int>&nums,int target,vector<int>&ans,vector<vector<int>>&myans ,int i){
 
 if(i >= nums.size()){
    return;
 }
 if(target<0){
    return ;
 }
  if(target==0){
    myans.push_back(ans);
    return ;
 }
 ans.push_back(nums[i]);
 cobination(nums,target-nums[i],ans,myans,i);
 ans.pop_back();
 int inc=i+1;
 cobination(nums,target,ans,myans,inc);

    }
    vector<vector<int>> combinationSum(vector<int>& nums, int target) {
        vector<int> ans;
        vector<vector<int>> myans;
        cobination(nums,target,ans,myans,0);

        return myans;
    }
};

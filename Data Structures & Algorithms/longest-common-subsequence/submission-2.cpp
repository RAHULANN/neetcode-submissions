class Solution {
public:

    int findLongCommonSubse(string text1,string text2,int i,int j,vector<vector<int>>&dp){
        if(i>=text1.length()||j>=text2.length()){
            return 0;
        }

        if(dp[i][j]!=-1){
            return dp[i][j];
        }
        int res=0;

        if(text1[i]==text2[j]){
            res=1+findLongCommonSubse(text1,text2,i+1,j+1,dp);
        }else{
            int include=findLongCommonSubse(text1,text2,i+1,j,dp);
            int jinclude=findLongCommonSubse(text1,text2,i,j+1,dp);

            res=max(include,jinclude);

        }
        dp[i][j]=res;
        return res;
    }
    int longestCommonSubsequence(string text1, string text2) {
        
        int n =text1.length()>text2.length()?text1.length():text2.length();
        vector<vector<int>> dp( n+1 ,vector<int>(n+1,-1));
 


       return findLongCommonSubse(text1,text2,0,0,dp);

    }
};

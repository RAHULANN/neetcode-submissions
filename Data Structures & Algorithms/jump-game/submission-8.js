class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    
    canJump(nums) {
        function jumpToreach(arr,n,dp){


if(dp[n]!=undefined){
    return dp[n]
}
  if(n==arr.length-1){
    return true
  }
  
  if(arr[n]==0){
    return false
  }
const end =Math.min(arr.length-1,arr[n]+n)
  for(let i=n+1;i<=end;i++){
  
   if(jumpToreach(arr,i,dp)){
    dp[i]=true
     return true
   }
  }
  dp[n]=false
  return false;

  
}

const dp={}
return jumpToreach(nums,0,dp)

    }
}

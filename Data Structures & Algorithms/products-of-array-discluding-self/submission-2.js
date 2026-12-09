class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const prefix=[1];
        const postfix=[1];
        const ans=[]

        let prod=1
        for(let i=0;i<nums.length;i++){
            prod=prod*nums[i]
            prefix[i]=prod
        }

          let pro=1
        for(let i=nums.length-1;i>=0;i--){
            pro=pro*nums[i]
            postfix[i]=pro
        }


        for(let i=0;i<nums.length;i++){
            const left=i-1<0?1:prefix[i-1]
            const right=i+1>=nums.length?1:postfix[i+1]
            ans[i]=left*right
        }

        return ans
    }
}

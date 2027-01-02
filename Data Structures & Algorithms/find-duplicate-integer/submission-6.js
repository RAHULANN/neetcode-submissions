class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
      

        let sum=0;
        let max=0;
        let min=10000000;
    
        for(let i=0;i<nums.length;i++){
           
           let ind=Math.abs(nums[i])-1
           if(nums[ind]<0){
            return Math.abs(nums[i]);
           }
           nums[ind]=nums[ind]*-1;
        }
        return -1;
   

    }
}

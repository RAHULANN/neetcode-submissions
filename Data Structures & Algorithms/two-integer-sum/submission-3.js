class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const obj={};

        for(let i=0;i<nums.length;i++){
            const need=target-nums[i]
            if(obj[need]){
                return [Number(obj[need]),i]
            }
            obj[nums[i]]=i.toString()
        }
    }
}

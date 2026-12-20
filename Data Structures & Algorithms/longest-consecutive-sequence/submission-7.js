class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        let myset=new Set(nums);

        let longest=0;

        for(let key of myset){
            if(!myset.has(key-1)){
                let len=1;

                while(myset.has(key+len)){
                    len++;
                }
                longest=Math.max(longest,len)
            }
        }
        return longest
    }
}

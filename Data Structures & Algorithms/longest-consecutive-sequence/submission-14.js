class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let obj=new Set(nums);

        let max=0;

        for(let key of obj){

            if(!obj.has(key-1)){

                let len=1;
                while(obj.has(key+len)){
                    len++;
                }

               max=Math.max(max,len)
                
            }
        }
        return max;
    }
}

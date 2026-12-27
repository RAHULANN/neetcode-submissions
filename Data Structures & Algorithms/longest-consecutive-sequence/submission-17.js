class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const obj={};
        for(let i=0;i<nums.length;i++){
            obj[nums[i]]=1+(obj[nums[i]]||0);
        }
      let max=0;
    //   console.log(obj)
      for( let key in obj){

        if(!obj[Number(key)-1]){

            let len=1;
            while(obj[Number(key)+len]){
                len++;
            }
            max=Math.max(max,len)
        }
      }

return max;

    }
}

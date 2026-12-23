class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

let numbers=nums
  let obj={}

  for(let i=0;i<numbers.length;i++){
    let needed=target-numbers[i]


    if(obj[Number(needed)]!=undefined){

      return [obj[needed],i]
    }
  
  
     obj[numbers[i]]=i

  }

  return []
    }
}

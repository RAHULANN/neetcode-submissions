class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
const numbers=nums
          let res=numbers[0]

  let currMax=1;
  let currMin=1;

  for(let i=0;i<numbers.length;i++){
   
const temp=numbers[i]*currMax
    currMax=Math.max(numbers[i]*currMax,numbers[i]*currMin,numbers[i])
    currMin=Math.min(temp,numbers[i]*currMin,numbers[i])

    res=Math.max(currMax,res)
    
  }
  return res
    }
}

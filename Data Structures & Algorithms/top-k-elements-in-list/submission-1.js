class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

const obj={}
        for(let i =0;i<nums.length;i++){
obj[nums[i]]=1+(obj[nums[i]]||0)
        }
        const arr=new Array(nums.length+1)

        // for(let i=0;i<nums.length;i++){
        //     let coun=obj[]
        // }
        for (let key in obj){
            if(arr[obj[key]]){
                arr[obj[key]]=[... arr[obj[key]],Number(key)]
            }else{
                arr[obj[key]]=[Number(key)]

            }
        }

       let ans=[]
       let curr=k;
       for(let i=arr.length-1;i>=0;i--){
            if(arr[i]&&arr[i].length){
                if(curr<=arr[i].length){
                    ans=[...ans,...arr[i]]
                    return ans;
                }else{
                    curr=curr-arr[i].length
                    ans=[...ans,...arr[i]]
                }
            }
       }

console.log(ans)
       return []
    }
}

class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const arr=[];
        const obj={"}":"{",")":"(","]":"["}

        for(let i=0;i<s.length;i++){
            if(s[i]=="("||s[i]=="{"||s[i]=="["){
                arr.push(s[i])
            }else{
                if(obj[s[i]]!=arr[arr.length-1]){
                    return false
                }else{
                    arr.splice(arr.length-1,1)
                }
            }
        }
          if(arr.length){
            return false;
          }
        return true;
    }
}

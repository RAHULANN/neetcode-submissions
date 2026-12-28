class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        let l=0;
        let res=0;
        const obj={};

        for(let r=0;r<s.length;r++){

            while(obj[s[r]]){
                delete obj[s[l]];
                l++;
            }

            obj[s[r]]=true;
            res=Math.max(res,r-l+1);
        }

        return res;
    }
}

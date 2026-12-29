class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {

        let window={};
        let have=0;
        let countT={};
        for(let i=0;i<t.length;i++){
            countT[t[i]]=1+(countT[t[i]]||0)
        }
        let need=Object.keys(countT).length;
        let l=0;
        let len=Infinity;
        let res=[-1,-1]

        for(let r=0;r<s.length;r++){

            const curr=s[r];
            window[curr]=1+(window[curr]||0)
            if(countT[curr]&&countT[curr]==window[curr]){
                have++;

            }

            while(have==need){
                 if(r-l+1<len){
                    len=r-l+1;
                    res=[l,r]
                 }
                 window[s[l]]=window[s[l]]-1;
                if(countT[s[l]]&&countT[s[l]]>window[s[l]]){
                    have=have-1;


                }
                l++;
            }
        }

        return len===Infinity?"":s.slice(res[0],res[1]+1)
    }
}

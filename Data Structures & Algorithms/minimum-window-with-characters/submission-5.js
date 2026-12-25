class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
   if (t === '') return '';
    // let need=t.length;
    // let have=0;
        let countT={}
  for (let c of t) {
            countT[c] = (countT[c] || 0) + 1;
        }

    let window={};
    // for(let i=0;i<t.length;i++){
    //     countT[t[i]]=1+(countT[t[i]]||0);
    // }
        let have = 0,
            need = Object.keys(countT).length;
    let l=0;
    let res=[-1,-1];
    let len=Infinity;

    for(let r=0;r<s.length;r++){
        const c=s[r];
        window[c]=1+(window[c]||0);
       
       if(countT[c]&&countT[c]===window[c]){
        have++;
       }
       while(have==need){

        if(r-l+1<len){
            len=r-l+1;
            res=[l,r];
        }

        window[s[l]]= window[s[l]]-1;
        if(countT[s[l]]&&window[s[l]]<countT[s[l]]){
            have=have-1;
        }

        l++;


       }

    }

  return len === Infinity ? '' : s.slice(res[0], res[1] + 1);
    }
}

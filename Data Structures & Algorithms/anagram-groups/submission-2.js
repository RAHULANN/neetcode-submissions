class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const obj={};


        for(let i=0;i<strs.length;i++){


            let el=strs[i]
            let sd=el.split("").sort().join("")


if(obj[sd]){
    obj[sd]=[...obj[sd],strs[i]]
}else{
     obj[sd]=[strs[i]]
}
// // if(obj[el])
            // obj[sd]=obj[sd]?obj[sd].push(strs[i]):[strs[i]];

            // if(obj[sd])

        }

        const val=Object.values(obj);
 
        return val
    }
}

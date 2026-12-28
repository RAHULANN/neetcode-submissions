class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        const objbuy={};
        let min=1000000;
        let mex=-1000000;
       
       let l=0;
       let r=l+1;
        let maxP=0;
       while(l<prices.length){
            
            if(prices[l]<prices[r]){

                let pro=prices[r]-prices[l];
                maxP=Math.max(maxP,pro)
            }else{
                l=r;
            }
            r++;

       }

       



        return maxP;
    }
}

class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l=1;
        let r=Math.max(...piles);

        let res=r;
        while(l<=r){

            let speed=Math.floor((r+l)/2);
            let totalTime=0;
            for(const p of piles){
                totalTime+=Math.ceil(p/speed);
            }

            if(totalTime<=h){
                res=speed;
                r=speed-1;
            }else{
                l=speed+1;
            }
        }

        return res;
    }
}

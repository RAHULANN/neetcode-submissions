class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {

     vector<int> leftProd(nums.size(),-1);
     vector<int> rightProd(nums.size(),-1);
     vector<int> res(nums.size(),-1);



int lefts=1;
     for(int i=0;i<nums.size();i++){
        lefts=lefts*nums[i];
        leftProd[i]=lefts;
     
     }

     int right=1;
     for(int i=nums.size()-1;i>=0;i--){
        right=right*nums[i];
        rightProd[i]=right;
     
     }

  for(int i=0;i<nums.size();i++){
       
       int le=1;
       if(i-1>=0){
          le=leftProd[i-1];
       }
       int rh=1;
       if(i+1<nums.size()){
        rh=rightProd[i+1];
       }
       res[i]=le*rh;

     
     }

     
return res;

     
    }
   
};

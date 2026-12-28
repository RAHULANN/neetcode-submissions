class Solution {
public:
    int trap(vector<int>& height) {

        vector<int> maxLeft(height.size(),0);
        vector<int> maxRight(height.size(),0);
        int mx=0;
        for(int i=0;i<height.size();i++){
             maxLeft[i]=mx;
             mx=max(mx,height[i]);
        }
      int m=0;
      for(int i=height.size()-1;i>=0;i--){
        maxRight[i]=m;
        m=max(m,height[i]);
      }

     int res=0;
      for(int i=0;i<height.size();i++){
        int minn=min(maxLeft[i],maxRight[i]);
         res=res+(minn-height[i]>0?minn-height[i]:0);
      }

      return res;

        
    }
};

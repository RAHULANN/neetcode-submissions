/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */

class Solution {
public:
    void totalLength(TreeNode* root, int k ,vector<int>&arr){
         if(root==NULL){
            return ;
        }  
        


        totalLength(root->left,k-1,arr);
        if(arr[0]==0) return;
         arr[0]--;

         if(arr[0]==0){
            arr[1]=root->val;
            return ;
         }
       totalLength(root->right,k-1,arr);
      

    }
    int kthSmallest(TreeNode* root, int k) {
        
        if(root==NULL){
            return 0;
        }
        vector<int> arr;
        arr.push_back(k);
        arr.push_back(0);

cout << "arr" <<arr[0];

      totalLength(root,k,arr);


return arr[1];
    }
};

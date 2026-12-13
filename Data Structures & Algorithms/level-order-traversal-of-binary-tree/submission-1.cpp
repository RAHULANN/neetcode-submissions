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
    vector<vector<int>> levelOrder(TreeNode* root) {
         vector<vector<int>> ans;
        if(root==NULL){
            return ans;
        }
        queue<TreeNode*> q;
      
        q.push(root);
        while(!q.empty()){
            vector<int> level;
            int len=q.size();
            for(int i=0;i<len;i++){
                    TreeNode* fronts=q.front();

                if(fronts){
                    level.push_back(fronts->val);
                  
                    q.pop();
                    if(fronts->left!=NULL) q.push(fronts->left);
                   if(fronts->right!=NULL)  q.push(fronts->right);

                }
            }
            if(level.size()>0){
            ans.push_back(level);

            }
        }

        return ans;
    }
};

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */

class Solution {
public:
    void reorderList(ListNode* head) {
        // ListNode* dummy=new ListNode(0,head);
ListNode* slow=head;
ListNode* fast=head->next;

while(fast&&fast->next){
    slow=slow->next;
    fast=fast->next->next;
}

ListNode* prev=NULL;
ListNode*second= slow->next;
slow->next=NULL;

while(second){
    ListNode* tmp=second->next;
    second->next=prev;
    prev=second;
    second=tmp;
}
ListNode* fist=head;
 second=prev;
while(second){
    ListNode* tmp1=fist->next;
    ListNode* tmp2=second->next;
    fist->next=second;
    second->next=tmp1;
    fist=tmp1;
    second=tmp2;
}





    }
};

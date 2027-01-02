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
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        // const st=new ListNode(0,head);

        int len=0;
        ListNode* nexts=head;
      
        // ListNode* dummy=new ListNode(0,head);
        while(nexts){
            len++;
            nexts=nexts->next;
        }

        int needToRemove=len-n;

        int count=0;
        cout<<"len"<<len<<endl;
        cout<<"needToRemove"<<needToRemove<<endl;
  ListNode* slow=head;

  if(needToRemove==0){
    return head->next;
  }
        while(slow){
        cout<<"count"<<count<<endl;

          if(count==needToRemove-1){
            // dummy->next=slow->next->next?slow->next->next:NULL;
            slow->next=slow->next->next;
            break;
          }else{
            // dummy=slow->next;

            slow=slow->next;
            
          }
          count++;
        }

        return head;
        
    }
};

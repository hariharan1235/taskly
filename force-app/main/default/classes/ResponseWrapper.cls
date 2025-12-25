public class ResponseWrapper 
{
    public class TaskListWrapper
    {
        @AuraEnabled public Date taskDate;
        @AuraEnabled public List<Task__c> taskList;
    }
}
public with sharing class TaskTriggerHandler extends TriggerHandler
{

    private List<Task__c> newTask;
    private Map<Id,Task__c> oldTaskMap;

    public TaskTriggerHandler() {
        this.newTask = (List<Task__c>) Trigger.new;
        this.oldTaskMap = (Map<Id,Task__c>) Trigger.oldMap;
    }

    public override void beforeInsert() 
    {
       checkTimeConflict(newTask);
    }
    public override void beforeUpdate()
    {
        isTimeModified();
    }

    public void isTimeModified()
    {
        List<Task__c> timeModifedTask = new List<Task__c>();
        for(Task__c task : newTask)
        {
            if(task.Start__c != oldTaskMap.get(task.Id).Start__c || task.End__c != oldTaskMap.get(task.Id).End__c)
            {
                timeModifedTask.add(task);
            }
        }

        if(timeModifedTask.size() > 0)
        {
            checkTimeConflict(timeModifedTask);
        }
    }

    public void checkTimeConflict(List<Task__c> taskList)
    {
        Id currentUserId = UserInfo.getUserId();
        Set<Date> taskDateSet = new Set<Date>();

        for(Task__c task : taskList)
        {
            taskDateSet.add(task.Date__c);
        }

        List<Task__c> existingTaskList = [SELECT Id,OwnerId,Date__c,Start__c,End__c,Name FROM Task__c WHERE OwnerId =:currentUserId AND Date__c IN :taskDateSet];

        for(Task__c task : taskList)
        {
            boolean hasTimeConflict = false;
            for(Task__c existingTask : existingTaskList)
            {
                if((task.Date__c != existingTask.Date__c) || (task.Id != null && task.Id == existingTask.Id))
                {
                    continue;
                }

                if(Utility.isTimeInRange(existingTask.Start__c,existingTask.End__c,task.Start__c) || Utility.isTimeInRange(existingTask.Start__c,existingTask.End__c,task.End__c))
                {
                    hasTimeConflict = true;
                    task.addError(Label.TimeConflictError + ' Conflict Task ID : '+existingTask.Name);
                    break;
                }
            }

            if(!hasTimeConflict)
            {
                for(Task__c compareTask : taskList)
                {
                    if(compareTask == task) continue;

                    if(Utility.isTimeInRange(compareTask.Start__c,compareTask.End__c,task.Start__c) ||
                        Utility.isTimeInRange(compareTask.Start__c,compareTask.End__c,task.End__c))
                    {
                        task.addError(Label.TimeConflictError);
                        break;
                    }
                }
            }
        }
    }
}
public with sharing class TaskOverviewController 
{
    @AuraEnabled(cacheable=false)
    public static List<ResponseWrapper.TaskListWrapper> getTaskListByDurations(Date startDate,Date endDate) 
    {
        try 
        {
            List<Task__c> tempTaskList = [SELECT Id,Name,Start__c,End__c,Date__c,Category__c,Status__c FROM Task__c WHERE Date__c >= :startDate AND Date__c <= :endDate ORDER BY Start__c];

            Map<Date, List<Task__c>> listOfTaskByDate = new Map<Date, List<Task__c>>();

            for (Task__c task : tempTaskList) 
            {
                if (!listOfTaskByDate.containsKey(task.Date__c)) 
                {
                    listOfTaskByDate.put(task.Date__c, new List<Task__c>());
                }
                listOfTaskByDate.get(task.Date__c).add(task);
            }

            List<Date> sortedDates = new List<Date>(listOfTaskByDate.keySet());
            sortedDates.sort();

            List<ResponseWrapper.TaskListWrapper> taskListWrapper = new List<ResponseWrapper.TaskListWrapper>();

            for (Date d : sortedDates) 
            {
                ResponseWrapper.TaskListWrapper taskWrapper = new ResponseWrapper.TaskListWrapper();
                taskWrapper.taskDate = d;
                taskWrapper.taskList = listOfTaskByDate.get(d);
                taskListWrapper.add(taskWrapper);
            }

            return taskListWrapper;
        } 
        catch (Exception e) 
        {
            String errorDetails = e.getTypeName() + ': ' + e.getMessage() + '\n' + e.getStackTraceString();
            LogService.log(errorDetails, 'ERROR');
            throw new AuraHandledException('Something went wrong: ' + e.getMessage());
        }
   }

   @AuraEnabled(cacheable=false)
   public static String makeStatusAsComplete(Id taskId) 
   {
        try 
        {
            Task__c task = [SELECT Id, Status__c FROM Task__c WHERE Id = :taskId];
            task.Status__c = Constants.STATUS_COMPLETED;
            update task;
            return 'success';
        } 
        catch (Exception e) 
        {
            String errorDetails = e.getTypeName() + ': ' + e.getMessage() + '\n' + e.getStackTraceString();
            LogService.log(errorDetails, 'ERROR');
            throw new AuraHandledException('Something went wrong: ' + e.getMessage());
        }
    }
}
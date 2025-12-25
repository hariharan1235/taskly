public with sharing class TaskManagerController {
    @AuraEnabled(cacheable = false)
    public static string createTask(String taskinfo)
    {
        try 
        {
            Map<String, Object> inputdata = (Map<String, Object>) JSON.deserializeUntyped(taskinfo);

            Task__c task = new Task__c();

            //task.Task_name__c = (String)inputdata.get(Constants.TASK_NAME);
            task.Category__c = (String)inputdata.get(Constants.CATOGORY);
            task.Command__c = (String)inputdata.get(Constants.COMMANDS);
            task.Date__c = Utility.getDateFormat((String)inputdata.get(Constants.DATE_VALUE));
            task.Start__c = Utility.getDateTimeFormat((String)inputdata.get(Constants.DATE_VALUE),(String)inputdata.get(Constants.STARTTIME));
            task.End__c = Utility.getDateTimeFormat((String)inputdata.get(Constants.DATE_VALUE),(String)inputdata.get(Constants.ENDTIME));
            task.Status__c = Constants.STATUS_IN_PROGRESS;

            INSERT task;
        } 
        catch (Exception e) 
        {
            System.debug('error');
        }

        return 'test';
    } 
}
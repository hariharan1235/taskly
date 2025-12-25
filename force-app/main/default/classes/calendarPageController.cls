public with sharing class calendarPageController {
    
    @AuraEnabled(cacheable=false)
    public static List<Task__c> getTasksByDateRange(Date startDate,Date endDate) 
    {
        System.debug('startDate =='+startDate);
        System.debug('endDate =='+endDate);
        try 
        {
            List<Task__c> tempTaskList = [SELECT Id,Name,Task_name__c,start__c,End__c,Date__c,Category__c,Status__c FROM Task__c WHERE Date__c >= :startDate AND Date__c < :endDate ORDER BY Start__c];

            return tempTaskList;
        } 
        catch (Exception e) 
        {
            String errorDetails = e.getTypeName() + ': ' + e.getMessage() + '\n' + e.getStackTraceString();
            LogService.log(errorDetails, 'ERROR');
            throw new AuraHandledException('Something went wrong: ' + e.getMessage());
        }
   } 
}
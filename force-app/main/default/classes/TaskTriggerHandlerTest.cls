@isTest
private class TaskTriggerHandlerTest {
    
    @testSetup
    static void setupTestData()
    {
        DateTime task1_startTime = DateTime.newInstance(2025, 7, 12, 8, 30, 00);
        DateTime task1_endTime = DateTime.newInstance(2025, 7, 12, 10, 30, 00);
        Date task1_Date = Date.newInstance(2025, 7, 12);
        
        DateTime task2_startTime = DateTime.newInstance(2025, 7, 12, 11, 30, 00);
        DateTime task2_endTime = DateTime.newInstance(2025, 7, 12, 13, 30, 00);
        Date task2_Date = Date.newInstance(2025, 7, 12);
        
        List<Task__c> taskList = new List<Task__c>();
        
        taskList.add(getTask(task1_Date,task1_startTime,task1_endTime));
        taskList.add(getTask(task2_Date,task2_startTime,task2_endTime));
        
        INSERT taskList;
        
    }
    
    @isTest
    static void checkTimeConflictTestCase_1()
    {
        DateTime conflict_task1_startTime = DateTime.newInstance(2025, 7, 12, 9, 30, 00);
        DateTime conflict_task1_endTime = DateTime.newInstance(2025, 7, 12, 11, 30, 00);
        Date conflict_task1_Date = Date.newInstance(2025, 7, 12);
        
        List<Task__c> taskList = new List<Task__c>();
        
        taskList.add(getTask(conflict_task1_Date,conflict_task1_startTime,conflict_task1_endTime));
        
        Database.SaveResult[] results = Database.insert(taskList, false);
        
        System.assert(results[0].getErrors()[0].getMessage().contains('Time Conflict'));
    }
    
    
    @isTest
    static void checkTimeConflictTestCase_2()
    {
        DateTime conflict_task1_startTime = DateTime.newInstance(2025, 7, 12, 12, 30, 00);
        DateTime conflict_task1_endTime = DateTime.newInstance(2025, 7, 12, 14, 30, 00);
        Date conflict_task1_Date = Date.newInstance(2025, 7, 12);
        
        List<Task__c> taskList = new List<Task__c>();
        
        taskList.add(getTask(conflict_task1_Date,conflict_task1_startTime,conflict_task1_endTime));
        
        Database.SaveResult[] results = Database.insert(taskList, false);
        
        System.assert(results[0].getErrors()[0].getMessage().contains('Time Conflict'));
    }


    @isTest
    static void checkTimeConflictTestCase_3()
    {
        
        DateTime conflict_task1_startTime = DateTime.newInstance(2025, 7, 12, 15, 30, 00);
        DateTime conflict_task1_endTime = DateTime.newInstance(2025, 7, 12, 16, 30, 00);
        Date conflict_task1_Date = Date.newInstance(2025, 7, 12);

        List<Task__c> taskList = new List<Task__c>();
        
        taskList.add(getTask(conflict_task1_Date,conflict_task1_startTime,conflict_task1_endTime));
        
        Database.SaveResult[] results = Database.insert(taskList, false);
        
        Assert.areEqual(results[0].isSuccess(),true,'Should be insert');
    }
    
    
    @isTest
    static void checkTimeConflictInBulkificationTest()
    {
        DateTime task1_startTime = DateTime.newInstance(2025, 7, 12, 9, 30, 00);
        DateTime task1_endTime = DateTime.newInstance(2025, 7, 12, 11, 30, 00);
        Date task1_Date = Date.newInstance(2025, 7, 13);
        
        DateTime task2_startTime = DateTime.newInstance(2025, 7, 12, 10, 30, 00);
        DateTime task2_endTime = DateTime.newInstance(2025, 7, 12, 12, 30, 00);
        Date task2_Date = Date.newInstance(2025, 7, 13);
        
        List<Task__c> taskList = new List<Task__c>();
        
        taskList.add(getTask(task1_Date,task1_startTime,task1_endTime));
        taskList.add(getTask(task2_Date,task2_startTime,task2_endTime));
        
        Database.SaveResult[] results = Database.insert(taskList, false);
        
        System.assert(results[0].getErrors()[0].getMessage().contains(Label.TimeConflictError));
        System.assert(results[1].getErrors()[0].getMessage().contains('Time Conflict'));
    }
    
    
    private static Task__c getTask(Date taskDate, DateTime startTime, DateTime endTime)
    {
        Task__c task = new Task__c();
        
        //task.Task_name__c = 'Test';
        task.Category__c = 'Wellness';
        task.Command__c = 'Test CMD';
        task.Date__c = taskDate;
        task.Start__c = startTime;
        task.End__c = endTime;
        task.Status__c = 'In Progress';
        
        return task;
    }
}
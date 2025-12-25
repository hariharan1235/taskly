trigger TasksTrigger on Task__c (before insert,before update,after insert) 
{
    new TaskTriggerHandler().run();
}
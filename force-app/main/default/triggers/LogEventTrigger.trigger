trigger LogEventTrigger on Log_Event__e (after insert) 
{
    if(Trigger.isAfter && Trigger.isInsert)
    {
        LogService.handleEventAfterInsert(Trigger.New);
    }
}
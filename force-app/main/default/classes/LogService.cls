public class LogService 
{
  public static void log(String message, String level) 
  {
    Log_Event__e eventObj = new Log_Event__e(Message__c = message,Level__c = level);

    Database.SaveResult result = EventBus.publish(eventObj);

    if (result.isSuccess()) 
    {
      System.debug('Event published successfully!');
    } 
    else 
    {
      System.debug('Event Publish failed: ' + result.getErrors()[0].getMessage());
    }
  }
  public static void handleEventAfterInsert(List<Log_Event__e> eventList)
  {
    List<Log__c> logList = new List<Log__c>();

    for(Log_Event__e event : eventList)
    {
        Log__c log = new Log__c();
        log.Message__c = event.Message__c;
        log.Level__c = event.Level__c;
        log.User__c = event.createdById;
        logList.add(log);
    }
    Database.insert(logList);
  }
}
public with sharing class TaskListController 
{
  public static final Integer TOTAL_RECORD_PER_PAGE = 10;
  
  @AuraEnabled(cacheable=false)
  public static taskWrapper getTaskList(String filterInfo, Integer pageNumber) 
  {
    try 
    {
        Map<String, Object> allFilterInfo = (Map<String, Object>) JSON.deserializeUntyped(filterInfo);

        Map<String, Object> filter = (Map<String, Object>) allFilterInfo.get('filter');
        Map<String, Object> sortby = (Map<String, Object>) allFilterInfo.get('sort');
        String searchKey = (String) allFilterInfo.get('search');

        String totalTaskQuery = 'SELECT COUNT(Id) total FROM Task__c';

        totalTaskQuery += generateFilterCondition(filter, searchKey);

        List<AggregateResult> results = Database.query(totalTaskQuery);

        Integer totalTask = (Integer) results[0].get('total');
        Integer offsetSize = (pageNumber * TOTAL_RECORD_PER_PAGE) - TOTAL_RECORD_PER_PAGE;

        String taskListQuery = 'SELECT Id,Name,Task_name__c,Date__c,End__c,Start__c,Status__c,Category__c FROM Task__c';

        taskListQuery += generateFilterCondition(filter, searchKey);
        taskListQuery += generateOrderByClause(sortby);
        taskListQuery += ' LIMIT '+TOTAL_RECORD_PER_PAGE+' OFFSET ' + offsetSize;

        List<Task__c> tasks = Database.query(taskListQuery);

        taskWrapper taskwrap = new taskWrapper();
        taskwrap.totalPage = (Integer) Math.ceil((Decimal) totalTask / TOTAL_RECORD_PER_PAGE);
        taskwrap.taskList = tasks;

        return taskwrap;
    } 
    catch (Exception e) 
    {
        String errorDetails = e.getTypeName() + ': ' + e.getMessage() + '\n' + e.getStackTraceString();
        LogService.log(errorDetails,Constants.LOG_LEVEL_ERROR);
        throw new AuraHandledException('Something went wrong: Contact Administrator');
    }
  }

  public static string generateFilterCondition(Map<String, Object> filter,String searchKey) 
  {
      List<String> whereContionsStr = new List<String>();

      String status = (String) filter.get('status');
      String category = (String) filter.get('category');
      String dateRange = (String) filter.get('dateRange');

      if (status != 'All') {
        whereContionsStr.add('Status__c = \'' + status + '\'');
      }
      if (category != 'All') {
        whereContionsStr.add('Category__c = \'' + category + '\'');
      }
      if (dateRange != 'All') {
        List<String> splitDate = dateRange.split(' to ');
        String startDate = splitDate[0];
        String endDate = splitDate[splitDate.size() - 1];

        whereContionsStr.add('Date__c >=' + startDate + ' AND Date__c <=' + endDate);
      }
      if (searchKey != '') {
        whereContionsStr.add('Task_name__c LIKE \'%' + searchKey + '%\'');
      }

      if (whereContionsStr.size() > 0) {
        return ' WHERE ' + String.join(whereContionsStr, ' AND ');
      }

      return '';
  }

  public static String generateOrderByClause(Map<String, Object> sortby) 
  {
      String orderBy = (String) sortby.get('sortBy');
      String sortType = (String) sortby.get('sortType');

      Map<String, String> fieldandAPIMap = new Map<String, String>{
        'None' => 'Name',
        'Time' => 'Start__c',
        'Priority' => 'Priority__c',
        'Category' => 'Category__c',
        'Status' => 'Status__c'
      };

      String orderByStr =' ORDER BY ' +fieldandAPIMap.get(orderBy) +' ' +sortType;

      return orderByStr;
  }

  public class taskWrapper 
  {
      @auraenabled
      public Integer totalPage;
      @auraenabled
      public List<Task__c> taskList;
  }
}
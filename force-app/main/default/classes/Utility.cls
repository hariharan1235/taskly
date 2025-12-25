public class Utility 
{
    public static DateTime getDateTimeFormat(String inputDate,String inputTime)
    {
        String inputDateTime = inputDate+' '+inputTime+':00';

        return DateTime.valueOf(inputDateTime);
    }

    public static Date getDateFormat(String inputDate)
    {
        return Date.valueOf(inputDate);
    }

    public static boolean isTimeInRange(DateTime startTime,DateTime endTime,DateTime checkTime)
    {
        if(startTime == null || endTime == null || checkTime == null)
        {
            return false;
        }

        return (checkTime.getTime() > startTime.getTime() && checkTime.getTime() < endTime.getTime());
    }
}
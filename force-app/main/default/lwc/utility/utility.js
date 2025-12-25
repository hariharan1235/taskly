// Check target date is today or not
export const isToday = (targetStrDate) => {

    if (targetStrDate.length == 0) {
        return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const inputDate = new Date(targetStrDate);
    inputDate.setHours(0, 0, 0, 0);

    return inputDate.getTime() === today.getTime();
}


export const getTodayDate = () => {

    const dateWithStartTime = new Date();
    dateWithStartTime.setHours(0, 0, 0, 0);

    return dateWithStartTime;
}

export const getNthDate = (startDate, n) => {
    const date = startDate;
    date.setDate(date.getDate() + n);
    date.setHours(23, 59, 59, 999);

    return date;
}

export const formatedDate = (dateStr) => {

    const dateObj = new Date(dateStr);

    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);

    return formattedDate; // dd/mmm/yyyy
}

export const get12hrFromatTime = (dateTimeStr) => {
    const dateObj = new Date(dateTimeStr);

    const options = { hour: 'numeric', minute: 'numeric', hour12: true };
    const time12HourFormat = dateObj.toLocaleString('en-US', options);

    return time12HourFormat;
}
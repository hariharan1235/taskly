import { LightningElement, track } from 'lwc';
import FullCalendar from '@salesforce/resourceUrl/FullCalendar';
import { loadScript, loadStyle } from 'lightning/platformResourceLoader';
import getTaskListByDurations from "@salesforce/apex/calendarPageController.getTasksByDateRange";

export default class Calendar extends LightningElement {
  isLibraryLoaded = false;
  isFetchEvent = true;
  currentView;
  calendar_startDate = null;
  calendar_endDate = null;

  @track calendar;
  @track events = [];

  connectedCallback() {
    let isMobileView = window.innerWidth < 768;
    this.currentView = isMobileView ? "timeGridDay" : "timeGridWeek";
    this.initialDate = Date.now();
  }

  renderedCallback() {
    if (this.isLibraryLoaded) {
      return;
    }

    Promise.all([loadScript(this, FullCalendar + "/dist/index.global.js")])
      .then(() => {
        console.log("Resources loaded");
        this.isLibraryLoaded = true;
        this.initializeCalendar();
      })
      .catch((error) => {
        console.error("Error loading resources", error);
      });
  }

  initializeCalendar() {
    let calendarEl = this.template.querySelector(".calendar");
    let isMobileView = window.innerWidth < 768;

    try {
      let calendar = new window.FullCalendar.Calendar(calendarEl, {
        initialDate: this.initialDate,
        initialView: this.currentView,
        nowIndicator: true,
        datesSet: this.handledateRangeChange.bind(this),
        allDay: false,
        headerToolbar: {
          left: "prev,next today",
          center: "title",
          right: isMobileView
            ? "timeGridDay,listWeek"
            : "dayGridMonth,timeGridWeek,timeGridDay,listWeek"
        },
        navLinks: true,
        editable: true,
        selectable: true,
        selectMirror: true,
        allDaySlot: false,
        height: 500,
        contentHeight: 600,
        dayMaxEvents: true,
        businessHours: {
          // days of week. an array of zero-based day of week integers (0=Sunday)
          daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
          startTime: "06:00",
          endTime: "22:00"
        },
        events: this.events
      });

      calendar.render();
    } catch (e) {
      console.log("Error" + JSON.stringify(e));
    }
  }

  prepareEvents(eventList) 
  {
    let events = [];

    for (let i = 0; i < eventList.length; i++) 
    {
      let tempEvent = {};
      tempEvent.title = eventList[i].Task_name__c;
      tempEvent.start = this.convertToIST(eventList[i].Start__c);
      tempEvent.end = this.convertToIST(eventList[i].End__c);
      tempEvent.color = "#0b3fa9";
      events.push(tempEvent);
    }

    this.events = events;
  }

  async handledateRangeChange(dateinfo) 
  {
    try 
    {
      if (!this.calendar_startDate || !this.calendar_endDate || this.calendar_startDate.getTime() !== dateinfo.view.currentStart.getTime() || this.calendar_endDate.getTime() !== dateinfo.view.currentEnd.getTime()) 
      {
        this.calendar_startDate = dateinfo.view.currentStart;
        this.calendar_endDate = dateinfo.view.currentEnd;
        const taksList = await getTaskListByDurations({
          startDate: this.calendar_startDate,
          endDate: this.calendar_endDate
        });
        this.prepareEvents(taksList);
        this.initialDate = dateinfo.view.currentStart;
        this.currentView = dateinfo.view.type;
        this.initializeCalendar();
      }
    } 
    catch (error) 
    {
      alert("Unexcepted error got " + error);
    }
  }

  convertToIST(utcDatestr) {

    let utcDate = new Date(utcDatestr);
    let istString = utcDate.toLocaleString("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    // Convert "DD/MM/YYYY, HH:MM:SS" → "YYYY-MM-DDTHH:MM:SS"
    let [datePart, timePart] = istString.split(", ");
    let [day, month, year] = datePart.split("/");

    return `${year}-${month}-${day}T${timePart}`;
  }
}
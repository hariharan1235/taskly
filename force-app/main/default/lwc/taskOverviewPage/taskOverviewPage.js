import { LightningElement, track } from "lwc";
import getTaskListByDurations from "@salesforce/apex/TaskOverviewController.getTaskListByDurations";
import { isToday, getTodayDate, getNthDate, formatedDate } from "c/utility";

export default class TaskOverview extends LightningElement {
  showTaskCreatePopup = false;
  hasTodayTasks = false;
  hasUpcomingTasks = false;
  @track todayTaskList = [];
  @track upcomingTaskList = [];

  connectedCallback() {
    this.getTaskListByDurations();
  }

  handleTaskFormPopUpClose() {
    this.showTaskCreatePopup = false;
  }
  handleNewTaskClick() {
    this.showTaskCreatePopup = true;
  }

  getTaskListByDurations() {
    let startDate = getTodayDate();
    let endDate = getNthDate(new Date(), 10);

    getTaskListByDurations({ startDate: startDate, endDate: endDate })
      .then((result) => {
        console.table(result);
        this.splitTodayAndUpcomeTask(result);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  splitTodayAndUpcomeTask(allTaskList) {
    this.resetAll();
    for (let i = 0; i < allTaskList.length; i++) {
      if (i == 0 && isToday(allTaskList[i].taskDate)) {
        this.todayTaskList = allTaskList[i].taskList;
        this.hasTodayTasks = true;
      } else {
        allTaskList[i].taskDate = formatedDate(allTaskList[i].taskDate);
        this.upcomingTaskList.push(allTaskList[i]);
        this.hasUpcomingTasks = true;
      }
    }
  }

  changeTaskStatus(event) {
    // alert(event.detail.taskId);
    this.showToast("success", "Task updated!", "Task status changed");
    this.getTaskListByDurations();
  }

  resetAll() {
    this.todayTaskList = [];
    this.upcomingTaskList = [];
    this.hasTodayTasks = false;
    this.hasUpcomingTasks = false;
  }

  showToast(variant, title, message) {
    const toast = this.template.querySelector("c-custom-toast");
    toast.show(variant, title, message);
  }
}
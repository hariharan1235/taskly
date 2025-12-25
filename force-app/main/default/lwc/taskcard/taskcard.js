import { LightningElement, api } from 'lwc';
import {get12hrFromatTime} from 'c/utility';
import makeStatusAsComplete from "@salesforce/apex/TaskOverviewController.makeStatusAsComplete";

const STATUS_COMPLETED = 'Completed';
const STATUS_INPROGRESS = 'In Progress';
const CLASS_COMPLETED = 'task-category completed';
const CLASS_INPROGRESS = 'task-category inprogress';

export default class Taskcard extends LightningElement {

    @api taskinfo;
    @api tasknum;

    get getStatusclass() 
    {
        switch (this.taskinfo.Status__c) 
        {
            case STATUS_COMPLETED:
                return CLASS_COMPLETED;
            case STATUS_INPROGRESS:
                return CLASS_INPROGRESS;
            default:
                return CLASS_INPROGRESS;
        }
    }

    get getFormatedStartTime() 
    {
        return get12hrFromatTime(this.taskinfo.Start__c);
    }

    get getFormatedEndTime() 
    {
        return get12hrFromatTime(this.taskinfo.End__c);
    }

    get getTaskNumber() 
    {
        return this.tasknum + 1;
    }

    markComplete(_event)
    {
        let taskId = this.taskinfo.Id;
        makeStatusAsComplete({taskId : taskId}).then((result)=>{
            if(result == 'success')
            {
                const myEvent = new CustomEvent('statuschange', {
                    detail: { taskId: taskId }
                });
                this.dispatchEvent(myEvent);
            }
        }).catch((error)=>{
            console.log(error);
        });
    }
}
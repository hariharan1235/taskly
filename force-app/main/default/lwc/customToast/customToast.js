import { LightningElement, api, track } from 'lwc';

const ERROR_VARIANT = 'error';
const SUCCESS_VARIANT = 'success';
const TOAST_CLASSNAME = 'toast';
const TOAST_DURATION = 8000;
const TOAST_VARIANTS = [SUCCESS_VARIANT, ERROR_VARIANT];

export default class CustomToast extends LightningElement {

    @track toastList = [];

    

    @api
    show(variant,title,message) 
    {
        if(TOAST_VARIANTS.indexOf(variant)==-1)
        {
            console.error('Invalid toast variant');
            return; 
        }
        this.addToast(variant,title,message);
    }

    addToast(variant,title,message) 
    {
        let toastInfo = {
            id: this.generateUniqueId(),
            variant: variant,
            title: title,
            message: message,
            isSuccess: this.isSuccess(variant),
            isError : this.isError(variant),
            classname :TOAST_CLASSNAME+' '+variant
        };

        this.toastList.push(toastInfo);

        setTimeout(() => {
            this.removeToast(toastInfo.id);
        }, TOAST_DURATION);
    }

    generateUniqueId() 
    {
        return Date.now().toString();
    }

    handleRemoveToast(event)
    {
        let toastId = event.currentTarget.dataset.id;
        this.removeToast(toastId);
    }

    removeToast(id)
    {
        this.toastList = this.toastList.filter(toast => toast.id !== id);
    }

    isSuccess(variant)
    {
        return variant == SUCCESS_VARIANT;
    }

    isError(variant)
    {
        return variant == ERROR_VARIANT;
    }

}
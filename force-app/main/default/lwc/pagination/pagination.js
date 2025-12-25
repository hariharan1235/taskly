import { LightningElement, track, api } from "lwc";

const DOTS = "...";

export default class Pagination extends LightningElement {
  //@api totalPage;
  //@api currentPage;

  _totalPage;
  @api
  get totalPage() {
    return this._totalPage;
  }
  set totalPage(value) {
    this._totalPage = value;
    if (value) {
      this.buildPagination();
    }
  }

  _currentPage;
  @api
  get currentPage() {
    return this._currentPage;
  }
  set currentPage(value) {
    this._currentPage = value;
    if (value) {
        this.buildPagination();
    }
  }

  @track paginationInfo = [];

  connectedCallback() {
    this.buildPagination();
  }

  renderedCallback() {
    const elements = this.template.querySelectorAll(".pagination-item");

    elements.forEach((el) => {
      const pageNum = el.dataset.pageNum;

      if (parseInt(pageNum, 10) === this.currentPage) {
        el.classList.add("active");
        el.classList.add("active");
      } else if (pageNum == DOTS) {
        el.classList.add("dots");
      } else {
        el.classList.remove("active");
        el.classList.remove("dots");
      }
    });
  }

  buildPagination() {
    //alert("From build pagination");
    let pageNumbers = [];

    let startIndex = this.getStartIndex();

    for (let i = startIndex; i < startIndex + 5; i++) {
      if (i > 0 && i <= this.totalPage) {
        pageNumbers.push(i);
      }
    }

    this.pushDots(pageNumbers);

    this.paginationInfo = [...pageNumbers];
  }

  pushDots(pageNumbers) {
    let startIndexGap = pageNumbers[0] - 1;
    let endIndexGap = this.totalPage - pageNumbers[pageNumbers.length - 1];

    if (startIndexGap == 1) {
      pageNumbers.splice(0, 0, 1);
    } else if (startIndexGap > 1) {
      pageNumbers.splice(0, 0, 1);
      pageNumbers.splice(1, 0, DOTS);
    }

    if (endIndexGap == 1) {
      pageNumbers.push(this.totalPage);
    } else if (endIndexGap > 1) {
      pageNumbers.push(DOTS);
      pageNumbers.push(this.totalPage);
    }
  }

  getStartIndex() {
    if (this.currentPage - 2 <= 1) {
      return 1;
    }

    let totalCurrentPagePlus2diff = this.totalPage - (this.currentPage + 2);

    return totalCurrentPagePlus2diff < 0
      ? this.currentPage - 2 + totalCurrentPagePlus2diff
      : this.currentPage - 2;
  }

  goNextPage() {
    if (this.currentPage == this.totalPage) return;

    this.currentPage = this.currentPage + 1;
    this.passToParent();
    this.buildPagination();
  }
  goPreviousPage() {
    if (this.currentPage == 1) return;
    this.currentPage = this.currentPage - 1;
    this.passToParent();
    this.buildPagination();
  }

  goToPage(event) {
    const pageNum = event.target.dataset.pageNum;

    if (pageNum == DOTS) return;

    this.currentPage = parseInt(pageNum, 10);

    this.passToParent();

    this.buildPagination();
  }

  passToParent() {
    this.dispatchEvent(
      new CustomEvent("pagechanged", { detail: this.currentPage })
    );
  }
}
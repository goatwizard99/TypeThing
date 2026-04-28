export class ViewModelBridge {
  static pageOneToTwoKey = "pageOneToTwo";
  static pageTwoToOneKey = "pageTwoToOne";

  static sendFromPageOne(value) {
    sessionStorage.setItem(this.pageOneToTwoKey, value);
  }

  static readForPageTwo() {
    return sessionStorage.getItem(this.pageOneToTwoKey) ?? "(nothing yet)";
  }

  static sendFromPageTwo(value) {
    sessionStorage.setItem(this.pageTwoToOneKey, value);
  }

  static readForPageOne() {
    return sessionStorage.getItem(this.pageTwoToOneKey) ?? "(nothing yet)";
  }
}

export class ViewModelBridge {
  private static readonly pageOneToTwoKey = "pageOneToTwo";
  private static readonly pageTwoToOneKey = "pageTwoToOne";

  static sendFromPageOne(value: string): void {
    sessionStorage.setItem(this.pageOneToTwoKey, value);
  }

  static readForPageTwo(): string {
    return sessionStorage.getItem(this.pageOneToTwoKey) ?? "(nothing yet)";
  }

  static sendFromPageTwo(value: string): void {
    sessionStorage.setItem(this.pageTwoToOneKey, value);
  }

  static readForPageOne(): string {
    return sessionStorage.getItem(this.pageTwoToOneKey) ?? "(nothing yet)";
  }
}

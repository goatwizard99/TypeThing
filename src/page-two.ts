import { ViewModelBridge } from "./shared.js";

class PageTwoViewModel {
  private readonly receivedFromPageOne = document.getElementById("receivedFromPageOne") as HTMLElement;
  private readonly replyInput = document.getElementById("messageToPageOne") as HTMLInputElement;
  private readonly sendBackButton = document.getElementById("sendBackToPageOne") as HTMLButtonElement;

  constructor() {
    this.render();
    this.sendBackButton.addEventListener("click", () => this.sendBack());
  }

  private render(): void {
    this.receivedFromPageOne.textContent = ViewModelBridge.readForPageTwo();
  }

  private sendBack(): void {
    ViewModelBridge.sendFromPageTwo(this.replyInput.value.trim() || "Hi from Page 2");
    window.location.href = "index.html";
  }
}

new PageTwoViewModel();

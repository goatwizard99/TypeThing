import { renderContext, type SharedContext } from "./page-template.js";

export default function createPage3ViewModel(container: HTMLElement, context: SharedContext): void {
  renderContext(container, context, "Page 3");
}

type SharedContext = {
  id: number;
  name: string;
  date: string;
};

type RouteConfig = {
  key: string;
  title: string;
  templatePath: string;
  scriptPath: string;
};

class ShellViewModel {
  private readonly appContainer = document.getElementById("appContainer") as HTMLElement;
  private readonly pageTitle = document.getElementById("pageTitle") as HTMLElement;
  private readonly navLinks = Array.from(document.querySelectorAll("[data-route]")) as HTMLAnchorElement[];
  private readonly context: SharedContext = {
    id: 101,
    name: "Ava Learner",
    date: new Date().toLocaleDateString(),
  };

  private readonly routes: RouteConfig[] = [
    { key: "page-1", title: "Page One", templatePath: "./views/page-1.html", scriptPath: "./js/pages/page-1.js" },
    { key: "page-2", title: "Page Two", templatePath: "./views/page-2.html", scriptPath: "./js/pages/page-2.js" },
    { key: "page-3", title: "Page Three", templatePath: "./views/page-3.html", scriptPath: "./js/pages/page-3.js" },
    { key: "page-4", title: "Page Four", templatePath: "./views/page-4.html", scriptPath: "./js/pages/page-4.js" },
    { key: "page-5", title: "Page Five", templatePath: "./views/page-5.html", scriptPath: "./js/pages/page-5.js" },
  ];

  constructor() {
    this.bindNavigation();
    void this.loadPage("page-1");
  }

  private bindNavigation(): void {
    this.navLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const routeKey = link.dataset.route;
        if (!routeKey) return;
        void this.loadPage(routeKey);
      });
    });
  }

  private async loadPage(routeKey: string): Promise<void> {
    const route = this.routes.find((item) => item.key === routeKey);
    if (!route) return;

    this.navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === routeKey);
    });

    const templateResponse = await fetch(route.templatePath);
    const templateHtml = await templateResponse.text();

    this.pageTitle.textContent = route.title;
    this.appContainer.innerHTML = templateHtml;

    const module = await import(route.scriptPath);
    const createViewModel = module.default as (container: HTMLElement, context: SharedContext) => void;
    createViewModel(this.appContainer, this.context);
  }
}

new ShellViewModel();

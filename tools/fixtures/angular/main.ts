import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { Button, Input } from "@butterui/angular";
import "./style.css";

@Component({
  selector: "app-root",
  imports: [Button, Input],
  template: `
    <uf-button variant="outline">Hello</uf-button>
    <uf-input placeholder="Name" [ufAttributes]="{ id: 'name', 'aria-label': 'Name' }" />
  `,
})
class App {}

bootstrapApplication(App).catch((error) => console.error(error));

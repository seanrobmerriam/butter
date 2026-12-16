import { component$, render } from "@qwik.dev/core";
import { Button, Input } from "@butterui/qwik";
import "./style.css";

const App = component$(() => (
  <>
    <Button variant="outline">Hello</Button>
    <Input id="name" aria-label="Name" placeholder="Name" />
  </>
));

render(document.getElementById("app")!, <App />);

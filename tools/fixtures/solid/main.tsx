import { render } from "solid-js/web";
import { Button, Input } from "@butterui/solid";
import "./style.css";

render(
  () => (
    <>
      <Button variant="outline">Hello</Button>
      <Input id="name" aria-label="Name" placeholder="Name" />
    </>
  ),
  document.getElementById("app")!,
);

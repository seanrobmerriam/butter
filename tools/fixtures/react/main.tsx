import { createRoot } from "react-dom/client";
import { Button, Input } from "@butterui/react";
import "./style.css";

createRoot(document.getElementById("app")!).render(
  <>
    <Button variant="outline">Hello</Button>
    <Input id="name" aria-label="Name" placeholder="Name" />
  </>,
);

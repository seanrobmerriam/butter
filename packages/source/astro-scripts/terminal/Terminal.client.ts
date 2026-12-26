// Browser behaviour for the Astro Terminal, which renders on the server only: scrolls to the newest
// output and follows what a page script adds. The build inlines this after every Terminal.
import { stick } from "../../src/lib/stick";
import { setUpEach } from "../shared/set-up";

setUpEach("terminal", (root) => stick(root.querySelector<HTMLElement>('[data-slot="terminal-viewport"]')));

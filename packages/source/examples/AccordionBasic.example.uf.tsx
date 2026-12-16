import Accordion from "../src/accordion/Accordion.uf.tsx";
import AccordionContent from "../src/accordion/AccordionContent.uf.tsx";
import AccordionItem from "../src/accordion/AccordionItem.uf.tsx";
import AccordionTrigger from "../src/accordion/AccordionTrigger.uf.tsx";

/**
 * Click a trigger to open its panel; single mode closes the others.
 * @category Accordion
 */
export default function AccordionBasic() {
	return (
		<Accordion class="w-96" defaultValue={["a"]}>
			<AccordionItem value="a">
				<AccordionTrigger>Is it accessible?</AccordionTrigger>
				<AccordionContent>Yes. It follows the WAI-ARIA disclosure pattern.</AccordionContent>
			</AccordionItem>
			<AccordionItem value="b">
				<AccordionTrigger>Is it styled?</AccordionTrigger>
				<AccordionContent>Yes, with Tailwind classes.</AccordionContent>
			</AccordionItem>
			<AccordionItem value="c">
				<AccordionTrigger>Is it animated?</AccordionTrigger>
				<AccordionContent>Yes, unless you prefer reduced motion.</AccordionContent>
			</AccordionItem>
		</Accordion>
	);
}

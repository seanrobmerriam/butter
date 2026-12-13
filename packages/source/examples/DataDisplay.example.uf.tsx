import Breadcrumb from "../src/breadcrumb/Breadcrumb.uf.tsx";
import Pagination from "../src/pagination/Pagination.uf.tsx";
import Table from "../src/table/Table.uf.tsx";
import Timeline from "../src/timeline/Timeline.uf.tsx";

/**
 * Sortable table, breadcrumb, pagination and timeline.
 * @category Data
 */
export default function DataDisplay() {
	return (
		<div class="grid w-[32rem] gap-6">
			<Breadcrumb items={[{ label: "Home", href: "#" }, { label: "Components", href: "#" }, { label: "Table" }]} />
			<Table
				caption="Invoices"
				rowKey="id"
				columns={[
					{ key: "id", label: "Invoice", sortable: true },
					{ key: "status", label: "Status" },
					{ key: "amount", label: "Amount", sortable: true },
				]}
				rows={[
					{ id: "INV001", status: "Paid", amount: "$250.00" },
					{ id: "INV002", status: "Pending", amount: "$150.00" },
					{ id: "INV003", status: "Unpaid", amount: "$350.00" },
				]}
			/>
			<Pagination total={10} />
			<Timeline
				items={[
					{ title: "Order placed", time: "Mon" },
					{ title: "Shipped", time: "Tue", active: true },
					{ title: "Delivered", description: "Expected Thursday" },
				]}
			/>
		</div>
	);
}

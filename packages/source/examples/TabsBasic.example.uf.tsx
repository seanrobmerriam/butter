import Tabs from "../src/tabs/Tabs.uf.tsx";
import TabsContent from "../src/tabs/TabsContent.uf.tsx";
import TabsList from "../src/tabs/TabsList.uf.tsx";
import TabsTrigger from "../src/tabs/TabsTrigger.uf.tsx";

/**
 * Click or use the arrow keys.
 * @category Tabs
 */
export default function TabsBasic() {
	return (
		<Tabs defaultValue="account" class="w-96">
			<TabsList>
				<TabsTrigger value="account">Account</TabsTrigger>
				<TabsTrigger value="password">Password</TabsTrigger>
				<TabsTrigger value="billing" disabled={true}>
					Billing
				</TabsTrigger>
			</TabsList>
			<TabsContent value="account">Make changes to your account here.</TabsContent>
			<TabsContent value="password">Change your password here.</TabsContent>
		</Tabs>
	);
}

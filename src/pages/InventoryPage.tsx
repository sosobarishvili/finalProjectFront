import { useParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ItemsPage from "./ItemsPage";
// We removed the generic InventoriesPage from the tabs for clarity
// import InventoriesPage from "./InventoriesPage";

const InventoryPage = () => {
  // Get the inventory ID from the URL (e.g., /inventories/clxkw8jw0000008l4hy231g5c)
  const { id } = useParams<{ id: string }>();

  // If there's no ID, we can't show anything.
  if (!id) {
    return <div>Inventory not found.</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Inventory Details</h1>
      <Tabs defaultValue="items">
        <TabsList>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="discussion">Discussion</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="customid">Custom ID</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
        </TabsList>
        <TabsContent value="items">
          {/* ✅ FIX: Pass the inventoryId from the URL to the ItemsPage */}
          <ItemsPage inventoryId={id} />
        </TabsContent>
        {/* We are removing the InventoriesPage from here as it's confusing to have a list of all inventories inside one inventory's page. */}
        {/* <TabsContent value="inventories">
          <InventoriesPage />
        </TabsContent> */}
        <TabsContent value="discussion">Comments thread</TabsContent>
        <TabsContent value="settings">Inventory settings form</TabsContent>
        <TabsContent value="customid">Custom ID builder</TabsContent>
        <TabsContent value="access">User access management</TabsContent>
        <TabsContent value="stats">Charts and stats</TabsContent>
      </Tabs>
    </div>
  );
};

export default InventoryPage;
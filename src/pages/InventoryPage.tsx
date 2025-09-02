import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const InventoryPage = () => {
  return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Inventory</h1>

      <Tabs defaultValue="items">
        <TabsList>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="discussion">Discussion</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="customid">Custom ID</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
        </TabsList>

        <TabsContent value="items">Items CRUD here</TabsContent>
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

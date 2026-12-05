import KitchenScreen from "../features/kitchen/KitchenScreen";
import "./KitchenPage.css";

export default function KitchenPage() {
  return (
    <main className="kitchen-page">
      <header className="kitchen-page-header">
        <p className="kitchen-page-eyebrow">Restaurant operations</p>
        <h1>Kitchen</h1>
        <p className="kitchen-page-description">
          Keep track of orders being prepared. The queue refreshes
          automatically.
        </p>
      </header>
      <KitchenScreen />
    </main>
  );
}

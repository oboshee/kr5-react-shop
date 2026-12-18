import { useShop } from '../context/ShopContext';

export default function Toast() {
  const { toast } = useShop();

  if (!toast.visible || !toast.message) return null;

  return (
    <div
      className={`toast toast--${toast.type} toast--visible`}
      role="status"
      aria-live="polite"
    >
      {toast.message}
    </div>
  );
}
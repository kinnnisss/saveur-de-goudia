import { demoDishes } from "@/features/menu/demo-data";

export type CartState = Readonly<Record<string, number>>;
export type CartAction =
  | { type: "add"; id: string; quantity?: number }
  | { type: "remove" | "delete"; id: string }
  | { type: "restore"; items: CartState }
  | { type: "clear" };

/** Local demo rules. Real prices and stock must be validated on the server in phase 3. */
export function cartReducer(state: CartState, action: CartAction): CartState {
  if (action.type === "clear") return {};
  if (action.type === "restore") {
    // Merge a removed selection with any newer additions, applying current demo limits.
    return Object.entries(action.items).reduce<CartState>(
      (next, [id, quantity]) => cartReducer(next, { type: "add", id, quantity }),
      state,
    );
  }
  const dish = demoDishes.find((item) => item.id === action.id);
  if (!dish) return state;
  const quantity = state[action.id] ?? 0;
  if (action.type === "add") {
    const amount = action.quantity ?? 1;
    if (!Number.isInteger(amount) || amount < 1) return state;
    if (dish.availability === "sold-out" || quantity >= dish.demoLimit)
      return state;
    return { ...state, [action.id]: Math.min(quantity + amount, dish.demoLimit) };
  }
  const next = { ...state };
  if (action.type === "delete" || quantity <= 1) delete next[action.id];
  else next[action.id] = quantity - 1;
  return next;
}

export function getCartSummary(state: CartState) {
  const items = demoDishes.flatMap((dish) => {
    const quantity = state[dish.id];
    if (
      !quantity ||
      !Number.isInteger(quantity) ||
      quantity < 0 ||
      dish.availability === "sold-out"
    )
      return [];
    return [{ dish, quantity: Math.min(quantity, dish.demoLimit) }];
  });
  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce(
      (sum, item) => sum + item.quantity * item.dish.price,
      0,
    ),
  };
}

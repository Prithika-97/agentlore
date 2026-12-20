"""Workflow vs agent on a simple and a messy refund, counting model calls.

    python refund_choice.py          # runs the 5 demo cases
    python -m unittest -v            # tests (from this folder)

Each `CountingModel` method call stands for one LLM request (latency + cost).
`misreads_policy=True` injects one early mistake to show how it carries forward.
No API key, no network. Store data is made up.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Dict, Optional, Tuple

REFUND_WINDOW_DAYS = 30


@dataclass
class Order:
    id: str
    price: float
    days_since_shipped: int
    items: Dict[str, str] = field(default_factory=dict)   # item -> "ok" | "broken" | "missing"


ORDERS: Dict[str, Order] = {
    "A100": Order("A100", 59.0, 1, {"headphones": "ok"}),
    "A101": Order("A101", 25.0, 45, {"kettle": "ok"}),
    "A102": Order("A102", 80.0, 5, {"lamp": "broken", "shade": "missing"}),
}

NOT_FOUND = "Can't find that order."
TOO_LATE = "Outside the refund window."


def find_order(order_id: Optional[str]) -> Optional[Order]:
    return ORDERS.get(order_id) if order_id else None


def in_window(order: Order) -> bool:
    return order.days_since_shipped <= REFUND_WINDOW_DAYS


class CountingModel:
    def __init__(self, misreads_policy: bool = False):
        self.calls = 0
        self.misreads_policy = misreads_policy

    def extract_order_id(self, message: str) -> Optional[str]:
        self.calls += 1
        words = (w.strip(".,:!?") for w in message.split())
        return next((w for w in words if w in ORDERS), None)

    def next_step(self, order: Order, seen: Dict[str, object]) -> Tuple[str, str]:
        self.calls += 1
        if len(order.items) > 1:
            unchecked = [i for i in order.items if i not in seen]
            if unchecked:
                return "check_item", unchecked[0]
        if "in_window" not in seen:
            return "check_policy", ""
        if not seen["in_window"] and not self.misreads_policy:   # the injected bug skips this
            return "answer", TOO_LATE
        bad = [f"{i} ({s})" for i, s in seen.items() if i != "in_window" and s != "ok"]
        return "answer", f"Refund {order.price:.2f}" + (f" for {', '.join(bad)}" if bad else "")


def refund_workflow(message: str, model: CountingModel) -> str:
    order = find_order(model.extract_order_id(message))   # the only LLM call
    if order is None:
        return NOT_FOUND
    if not in_window(order):
        return TOO_LATE
    return f"Refund {order.price:.2f}"


def refund_agent(message: str, model: CountingModel, max_steps: int = 8, trace: bool = False) -> str:
    order = find_order(model.extract_order_id(message))
    if order is None:
        return NOT_FOUND

    seen: Dict[str, object] = {}
    for _ in range(max_steps):
        action, arg = model.next_step(order, seen)          # one LLM call per step
        if trace:
            print(f"      -> {action} {arg}".rstrip())
        if action == "answer":
            return arg
        if action == "check_item":
            seen[arg] = order.items[arg]
        elif action == "check_policy":
            seen["in_window"] = in_window(order)
    return f"Hit max_steps={max_steps}."


CASES = [
    ("workflow, simple", refund_workflow, "Refund A100 please", {}),
    ("agent, simple", refund_agent, "Refund A100 please", {}),
    ("agent, bad early read", refund_agent, "Refund A101 please", {"misreads_policy": True}),
    ("workflow, messy", refund_workflow, "Order A102: half of it is broken and the rest never came.", {}),
    ("agent, messy", refund_agent, "Order A102: half of it is broken and the rest never came.", {}),
]


def main() -> None:
    print(f"{'case':<24}{'calls':>6}  reply")
    for name, fn, msg, kw in CASES:
        model = CountingModel(**kw)
        reply = fn(msg, model)
        print(f"{name:<24}{model.calls:>6}  {reply}")


if __name__ == "__main__":
    main()

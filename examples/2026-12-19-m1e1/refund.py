"""Refund request handled two ways: a fixed workflow vs. an agent loop.

    python refund.py                 # run both on the demo orders
    python refund.py --order A101    # one order
    python refund.py --mode agent -v # agent only, print every step

No API key, no network. `RuleModel` stands in for the LLM so the control flow is
easy to read; swap it for anything that implements `Model.next_step`.
Store data is made up.
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Any, Callable, Dict, List, Optional, Protocol

TODAY = date(2026, 12, 19)
REFUND_WINDOW_DAYS = 30


@dataclass
class Order:
    id: str
    item: str
    price: float
    shipped_on: date
    status: str = "shipped"


def demo_orders() -> Dict[str, Order]:
    return {
        "A100": Order("A100", "headphones", 59.0, TODAY - timedelta(days=1)),
        "A101": Order("A101", "kettle", 25.0, TODAY - timedelta(days=45), "delivered"),
    }


# --- tools -------------------------------------------------------------------
# These are the calls a plain chatbot can't make. Workflow and agent share them.

class Store:
    def __init__(self, orders: Dict[str, Order]):
        self.orders = orders

    def find_order(self, order_id: str) -> Optional[Order]:
        return self.orders.get(order_id)

    def check_policy(self, order: Order) -> Dict[str, Any]:
        age = (TODAY - order.shipped_on).days
        return {"allowed": age <= REFUND_WINDOW_DAYS, "age_days": age}

    def issue_refund(self, order: Order) -> float:
        order.status = "refunded"
        return order.price

    def tools(self) -> Dict[str, Callable[..., Any]]:
        return {"find_order": self.find_order,
                "check_policy": self.check_policy,
                "issue_refund": self.issue_refund}


# --- workflow: code decides the order of steps ----------------------------------

def refund_workflow(store: Store, order_id: str, log: Callable[[str], None] = print) -> str:
    order = store.find_order(order_id)
    log(f"  find_order({order_id!r}) -> {order and order.item}")
    if order is None:
        return "Can't find that order."

    policy = store.check_policy(order)
    log(f"  check_policy -> {policy}")
    if not policy["allowed"]:
        return f"Outside the {REFUND_WINDOW_DAYS}-day window ({policy['age_days']} days)."

    amount = store.issue_refund(order)
    log(f"  issue_refund -> {amount:.2f}")
    return f"Refunded {amount:.2f} for the {order.item}."


# --- agent: the model decides the next step -------------------------------------

@dataclass
class Step:
    tool: Optional[str] = None          # tool to call, or None when the model answers
    args: Dict[str, Any] = field(default_factory=dict)
    answer: Optional[str] = None


class Model(Protocol):
    def next_step(self, order_id: str, history: List[Dict[str, Any]]) -> Step: ...


class RuleModel:
    """Fake LLM: picks the next tool from what it has seen so far."""

    def next_step(self, order_id: str, history: List[Dict[str, Any]]) -> Step:
        seen = {h["tool"]: h["result"] for h in history}

        if "find_order" not in seen:
            return Step("find_order", {"order_id": order_id})
        order = seen["find_order"]
        if order is None:
            return Step(answer="Can't find that order.")

        if "check_policy" not in seen:
            return Step("check_policy", {"order": order})
        if not seen["check_policy"]["allowed"]:
            return Step(answer="Outside the refund window, passing you to a human.")

        if "issue_refund" not in seen:
            return Step("issue_refund", {"order": order})
        return Step(answer=f"Refunded {seen['issue_refund']:.2f} for the {order.item}.")


def refund_agent(store: Store, order_id: str, model: Model, max_steps: int = 5,
                 log: Callable[[str], None] = print) -> str:
    tools = store.tools()
    history: List[Dict[str, Any]] = []

    for i in range(1, max_steps + 1):
        step = model.next_step(order_id, history)
        if step.answer is not None:
            log(f"  [{i}] answer")
            return step.answer
        if step.tool not in tools:                       # never run a tool the model made up
            return f"Model asked for unknown tool {step.tool!r}, stopping."
        result = tools[step.tool](**step.args)           # model picks, our code executes
        log(f"  [{i}] {step.tool} -> {getattr(result, 'item', result)}")
        history.append({"tool": step.tool, "result": result})

    return f"Hit max_steps={max_steps}, stopping."


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--order", action="append", help="order id (repeatable), default: all demo orders")
    p.add_argument("--mode", choices=["workflow", "agent", "both"], default="both")
    p.add_argument("-v", "--verbose", action="store_true")
    a = p.parse_args()

    log = print if a.verbose or a.mode != "both" else (lambda _: None)
    for oid in a.order or list(demo_orders()):
        if a.mode in ("workflow", "both"):
            print(f"workflow {oid}: {refund_workflow(Store(demo_orders()), oid, log)}")
        if a.mode in ("agent", "both"):
            print(f"agent    {oid}: {refund_agent(Store(demo_orders()), oid, RuleModel(), log=log)}")


if __name__ == "__main__":
    main()

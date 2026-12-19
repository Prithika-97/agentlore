"""M1·E1 teaching example: the same refund request, handled by a workflow and by an agent.

Run:  python refund.py
Needs: Python 3.9+ only. No API key, no network: the "model" is a tiny rule-based stand-in (MockModel) so the
example runs for free. In a real agent, MockModel.next_step would be one call to an LLM with these tools described.

The store, orders and policy are a fictional example.
"""
from datetime import date, timedelta

TODAY = date(2026, 12, 19)

# ---- the store's systems (what a plain chatbot can't reach) -------------------------------------------------
ORDERS = {
    "A100": {"item": "headphones", "price": 59.0, "shipped": TODAY - timedelta(days=1), "status": "shipped"},
    "A101": {"item": "kettle", "price": 25.0, "shipped": TODAY - timedelta(days=45), "status": "delivered"},
}
REFUND_WINDOW_DAYS = 30


def find_order(order_id):
    order = ORDERS.get(order_id)
    return {"found": order is not None, **(order or {})}


def check_policy(order):
    days = (TODAY - order["shipped"]).days
    ok = days <= REFUND_WINDOW_DAYS
    return {"allowed": ok, "reason": f"shipped {days} day(s) ago, window is {REFUND_WINDOW_DAYS} days"}


def issue_refund(order_id, amount):
    ORDERS[order_id]["status"] = "refunded"
    return {"refunded": amount}


# ---- 1. a workflow: YOUR CODE picks every step, in a fixed order ----------------------------------------------
def refund_workflow(order_id):
    print(f"\nWORKFLOW for order {order_id} (your code picks the steps)")
    order = find_order(order_id)                       # step 1, always
    print("  1 find_order   ->", "found" if order["found"] else "not found")
    if not order["found"]:
        return "Sorry, I can't find that order."
    policy = check_policy(order)                       # step 2, always
    print("  2 check_policy ->", policy)
    if not policy["allowed"]:
        return f"Sorry, this order is outside the refund window ({policy['reason']})."
    result = issue_refund(order_id, order["price"])    # step 3, always
    print("  3 issue_refund ->", result)
    return f"Done: refunded {order['price']:.2f} for the {order['item']}."


# ---- 2. an agent: THE MODEL picks the next step, sees the result, and decides again -----------------------------
TOOLS = {"find_order": find_order, "check_policy": check_policy, "issue_refund": issue_refund}


class MockModel:
    """Stand-in for an LLM. It looks at what happened so far and picks the next tool (or answers)."""

    def next_step(self, request, history):
        done = {h["tool"]: h["result"] for h in history}
        if "find_order" not in done:
            return {"tool": "find_order", "args": {"order_id": request["order_id"]}}
        order = done["find_order"]
        if not order["found"]:
            return {"answer": "Sorry, I can't find that order."}
        if "check_policy" not in done:
            return {"tool": "check_policy", "args": {"order": order}}
        if not done["check_policy"]["allowed"]:
            return {"answer": "That order is outside the refund window. I can pass you to a person."}
        if "issue_refund" not in done:
            return {"tool": "issue_refund", "args": {"order_id": request["order_id"], "amount": order["price"]}}
        return {"answer": f"Done: refunded {order['price']:.2f} for the {order['item']}."}


def refund_agent(order_id, model=MockModel(), max_steps=5):
    print(f"\nAGENT for order {order_id} (the model picks the steps, max {max_steps})")
    request, history = {"order_id": order_id}, []
    for step in range(1, max_steps + 1):              # the agent loop
        decision = model.next_step(request, history)
        if "answer" in decision:
            print(f"  {step} model answers")
            return decision["answer"]
        result = TOOLS[decision["tool"]](**decision["args"])   # YOUR code runs the tool the model asked for
        print(f"  {step} model calls {decision['tool']:<12} -> {result}")
        history.append({"tool": decision["tool"], "result": result})
    return "Stopped: step limit reached."             # a stopping condition keeps the loop under control


if __name__ == "__main__":
    print("Reply:", refund_workflow("A100"))
    ORDERS["A100"]["status"] = "shipped"             # reset for the second run
    print("Reply:", refund_agent("A100"))
    print("Reply:", refund_agent("A101"))
    print("\nSame result here, because the steps are fixed. That's the point of the episode: when you can write the")
    print("steps down in advance, a workflow is simpler, cheaper and easier to test than an agent.")

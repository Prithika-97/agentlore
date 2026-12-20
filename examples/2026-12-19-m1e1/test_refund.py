import unittest

from refund import RuleModel, Step, Store, demo_orders, refund_agent, refund_workflow

quiet = lambda _: None  # noqa: E731


class RefundTest(unittest.TestCase):
    def run_both(self, order_id):
        wf = refund_workflow(Store(demo_orders()), order_id, quiet)
        ag = refund_agent(Store(demo_orders()), order_id, RuleModel(), log=quiet)
        return wf, ag

    def test_in_window_gets_refunded(self):
        wf, ag = self.run_both("A100")
        self.assertIn("Refunded 59.00", wf)
        self.assertIn("Refunded 59.00", ag)

    def test_late_order_is_refused(self):
        wf, ag = self.run_both("A101")
        self.assertIn("Outside", wf)
        self.assertIn("Outside", ag)

    def test_unknown_order(self):
        wf, ag = self.run_both("ZZZ")
        self.assertEqual(wf, ag)

    def test_agent_stops_at_max_steps(self):
        class Loops:
            def next_step(self, order_id, history):
                return Step("find_order", {"order_id": order_id})

        out = refund_agent(Store(demo_orders()), "A100", Loops(), max_steps=3, log=quiet)
        self.assertIn("max_steps=3", out)

    def test_agent_rejects_made_up_tool(self):
        class Hallucinates:
            def next_step(self, order_id, history):
                return Step("delete_all_orders")

        out = refund_agent(Store(demo_orders()), "A100", Hallucinates(), log=quiet)
        self.assertIn("unknown tool", out)


if __name__ == "__main__":
    unittest.main()

import unittest

from refund_choice import NOT_FOUND, TOO_LATE, CountingModel, refund_agent, refund_workflow


class WorkflowPaths(unittest.TestCase):
    """Three paths, three tests. This is the 'easy to test' argument from the episode."""

    def test_refund(self):
        self.assertEqual(refund_workflow("Refund A100 please", CountingModel()), "Refund 59.00")

    def test_too_late(self):
        self.assertEqual(refund_workflow("Refund A101 please", CountingModel()), TOO_LATE)

    def test_not_found(self):
        self.assertEqual(refund_workflow("Refund my order", CountingModel()), NOT_FOUND)


class AgentBehaviour(unittest.TestCase):
    def test_same_answer_more_calls(self):
        wf, ag = CountingModel(), CountingModel()
        self.assertEqual(refund_workflow("Refund A100", wf), refund_agent("Refund A100", ag))
        self.assertGreater(ag.calls, wf.calls)

    def test_messy_order_lists_each_problem(self):
        out = refund_agent("A102 is a mess", CountingModel())
        self.assertIn("lamp (broken)", out)
        self.assertIn("shade (missing)", out)

    def test_workflow_misses_messy_details(self):
        self.assertNotIn("lamp", refund_workflow("A102 is a mess", CountingModel()))

    def test_early_mistake_carries_through(self):
        # model misreads the policy check, so a late order gets refunded
        self.assertEqual(refund_agent("Refund A101", CountingModel(misreads_policy=True)), "Refund 25.00")


if __name__ == "__main__":
    unittest.main()
